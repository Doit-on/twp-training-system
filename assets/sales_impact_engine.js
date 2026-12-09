/**
 * TWP Sales Impact, Correlation & Churn Intelligence Engine (v1.22.78)
 * Strict Module-First & Strangler Rule (<= 500 lines):
 *  1. Auto-fetches live registrations from Cloud (GET_EVENT_REGISTRATIONS) & purges stale localStorage when Cloud is empty
 *  2. Auto-loads & caches data/TWP_Sales_Ledger_2026.xlsx in IndexedDB (avoids 5MB localStorage limit)
 *  3. Auto-switches to "Registered = Attended" when checkedIn === 0 (COMPLETED / Excel rosters) with 1-click toggle
 *  4. Resilient school matching (typos like โรวเรียน, quotes, prefixes) + Province Mismatch Guard + ROI card
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.78';
  const IDB_NAME = 'twp_sales_analytics_db';
  const IDB_STORE = 'ledger_cache';
  const IDB_KEY = 'sales_ledger_v1';
  const DEFAULT_LEDGER_URL = 'data/TWP_Sales_Ledger_2026.xlsx';

  const state = {
    ledgerMap: null,
    ledgerMeta: null,
    ledgerLoading: false,
    ledgerError: '',
    autoLedgerAttempted: false,
    fetchedEventIds: new Set(),
    loadingEventId: '',
    fetchErrorByEvent: {},
    modeOverrideByEvent: {}
  };

  function esc(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtNum(n) {
    return (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function normalizeSchoolKey(raw) {
    if (!raw) return 'unspecified';
    let s = String(raw).trim();
    if (!s || s === '-' || s === 'ไม่ระบุ' || s === 'ไม่ได้ระบุ' || s === 'ไม่ระบุโรงเรียน') return 'unspecified';
    s = s
      .replace(/["'“”‘’`()\[\]{}]/g, ' ')
      .replace(/^(โรงเรียน|โรวเรียน|โรงเรัยน|โรงเรีนน|ร\.ร\.|รร\.|วิทยาลัย|สถาบัน|มหาวิทยาลัย|ศูนย์การศึกษา)\s*/gi, '')
      .replace(/\s+(school|high\s*school|witthaya|wittaya)$/i, '')
      .replace(/\s+/g, '')
      .trim()
      .toLowerCase();
    return s || 'unspecified';
  }

  // ------------------- INDEXEDDB LEDGER CACHE -------------------
  function withIdbStore(mode, fn) {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') { reject(new Error('IndexedDB unavailable')); return; }
      const openReq = indexedDB.open(IDB_NAME, 1);
      openReq.onupgradeneeded = function (e) {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
      };
      openReq.onerror = function () { reject(openReq.error || new Error('IndexedDB open error')); };
      openReq.onsuccess = function () {
        const tx = openReq.result.transaction(IDB_STORE, mode);
        fn(tx.objectStore(IDB_STORE), tx, resolve, reject);
      };
    });
  }

  function readLedgerFromIdb() {
    return withIdbStore('readonly', function (store, _tx, resolve, reject) {
      const req = store.get(IDB_KEY);
      req.onsuccess = function () { resolve(req.result || null); };
      req.onerror = function () { reject(req.error); };
    }).catch(function (err) {
      console.warn('[SalesImpact] IndexedDB read skipped:', err && err.message ? err.message : err);
      return null;
    });
  }

  function writeLedgerToIdb(meta, entries) {
    return withIdbStore('readwrite', function (store, tx, resolve, reject) {
      store.put({ meta: meta, entries: entries, savedAt: Date.now() }, IDB_KEY);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { reject(tx.error); };
    }).catch(function (err) {
      console.warn('[SalesImpact] IndexedDB write skipped:', err && err.message ? err.message : err);
      return false;
    });
  }

  function clearLedgerInIdb() {
    return withIdbStore('readwrite', function (store, tx, resolve) {
      store.delete(IDB_KEY);
      tx.oncomplete = function () { resolve(true); };
      tx.onerror = function () { resolve(false); };
    }).catch(function (err) {
      console.warn('[SalesImpact] IndexedDB clear skipped:', err && err.message ? err.message : err);
      return false;
    });
  }

  function syncLegacyGlobals() {
    global.uploadedSalesLedgerData = state.ledgerMap;
    global.uploadedSalesLedgerMeta = state.ledgerMeta;
  }

  // ------------------- SALES LEDGER PARSER & AUTO-LOADER -------------------
  function parseLedgerWorkbookBuffer(buffer, fileName) {
    if (typeof global.XLSX === 'undefined') throw new Error('ไลบรารี SheetJS (XLSX) ยังไม่พร้อมใช้งาน');
    const wb = global.XLSX.read(new Uint8Array(buffer), { type: 'array' });
    const rawRows = global.XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
    if (!rawRows || rawRows.length === 0) throw new Error('ไฟล์ยอดขายไม่มีข้อมูล');

    const tempMap = new Map();
    let totalSalesAmount = 0;

    rawRows.forEach(function (r) {
      let school = '', amount = 0, products = '', salesRep = '', province = '';
      Object.entries(r).forEach(function (pair) {
        const key = String(pair[0] || '').toLowerCase().trim();
        const rawVal = pair[1];
        const val = String(rawVal == null ? '' : rawVal).trim();
        if (key.includes('ชื่อ ลค') || key.includes('โรงเรียน') || key.includes('school') || key.includes('customer') || key.includes('ลูกค้า')) {
          if (!school) school = val;
        } else if (key.includes('รวมเงิน') || key.includes('ยอดขาย') || key.includes('sales') || key.includes('amount') || key.includes('มูลค่า')) {
          const num = parseFloat(String(rawVal).replace(/,/g, ''));
          if (!isNaN(num) && num > 0) amount = num;
        } else if (key.includes('ชื่อสินค้า') || key.includes('สินค้า') || key.includes('product')) {
          if (!products) products = val;
        } else if (key.includes('ชื่อพนง ขาย') || key.includes('พนง ขาย') || key.includes('rep') || key.includes('เซลส์')) {
          if (!salesRep) salesRep = val;
        } else if (key.includes('พื้นที่') || key.includes('จังหวัด') || key.includes('province')) {
          if (!province) province = val;
        }
      });

      if (!school || school === '-' || school.includes('หน้าร้าน')) return;
      const cleanKey = normalizeSchoolKey(school);
      if (cleanKey === 'unspecified') return;
      totalSalesAmount += amount;
      if (!tempMap.has(cleanKey)) {
        tempMap.set(cleanKey, { schoolName: school, amount: 0, products: new Set(), salesRep: salesRep || 'ทีมขายประจำเขต', province: province });
      }
      const entry = tempMap.get(cleanKey);
      entry.amount += amount;
      if (products) entry.products.add(products);
      if (salesRep && salesRep !== 'ส่วนกลาง') entry.salesRep = salesRep;
    });

    const processedMap = new Map();
    tempMap.forEach(function (v, k) {
      processedMap.set(k, {
        schoolName: v.schoolName,
        amount: v.amount,
        products: Array.from(v.products).slice(0, 3).join(', ') || 'ชุดแบบเรียน TWP',
        salesRep: v.salesRep,
        province: v.province
      });
    });

    state.ledgerMap = processedMap;
    state.ledgerMeta = { fileName: fileName || 'TWP_Sales_Ledger_2026.xlsx', rowCount: processedMap.size, totalAmount: totalSalesAmount };
    state.ledgerError = '';
    syncLegacyGlobals();
    writeLedgerToIdb(state.ledgerMeta, Array.from(processedMap.entries()));
    return { map: processedMap, meta: state.ledgerMeta };
  }

  async function ensureSalesLedgerLoaded(forceReload) {
    if (!forceReload && state.ledgerMap && state.ledgerMap.size > 0) { syncLegacyGlobals(); return true; }
    if (!forceReload && global.uploadedSalesLedgerData && global.uploadedSalesLedgerData.size > 0) {
      state.ledgerMap = global.uploadedSalesLedgerData;
      state.ledgerMeta = global.uploadedSalesLedgerMeta || { fileName: 'ไฟล์ยอดขายที่นำเข้า', rowCount: state.ledgerMap.size, totalAmount: 0 };
      return true;
    }
    if (state.ledgerLoading) return false;

    state.ledgerLoading = true;
    state.ledgerError = '';
    try {
      if (!forceReload) {
        const cached = await readLedgerFromIdb();
        if (cached && Array.isArray(cached.entries) && cached.entries.length > 0) {
          state.ledgerMap = new Map(cached.entries);
          state.ledgerMeta = cached.meta;
          syncLegacyGlobals();
          return true;
        }
      }
      state.autoLedgerAttempted = true;
      const resp = await fetch(DEFAULT_LEDGER_URL);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      parseLedgerWorkbookBuffer(await resp.arrayBuffer(), 'ไฟล์ยอดขายล่าสุด (TWP_Sales_Ledger_2026.xlsx)');
      return true;
    } catch (err) {
      state.ledgerError = 'ไม่สามารถโหลดไฟล์ยอดขายอัตโนมัติได้ (' + (err && err.message ? err.message : 'offline') + ') — กดปุ่มเลือกไฟล์ยอดขายด้านล่างได้ทันที';
      console.warn('[SalesImpact] Ledger auto-load warning:', err);
      return false;
    } finally {
      state.ledgerLoading = false;
    }
  }

  function clearLedgerCache() {
    state.ledgerMap = null;
    state.ledgerMeta = null;
    state.autoLedgerAttempted = true;
    syncLegacyGlobals();
    clearLedgerInIdb();
  }

  // ------------------- CLOUD REGISTRATION AUTO-HYDRATION -------------------
  function getLocalAttendees(eventId) {
    const raw = localStorage.getItem('twp_onsite_attendees_' + eventId);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (err) {
        console.warn('[SalesImpact] Cache parse warning:', err);
      }
    }
    if (eventId === 'EVT-20261116-5111' && typeof global.TWP_OFFICIAL_ROSTER_5111 !== 'undefined') {
      return JSON.parse(JSON.stringify(global.TWP_OFFICIAL_ROSTER_5111));
    }
    return [];
  }

  async function ensureEventAttendeesLoaded(eventId, forceRefresh) {
    if (!eventId) return [];
    const existing = getLocalAttendees(eventId);
    if (!forceRefresh && state.fetchedEventIds.has(eventId) && existing.length > 0) return existing;
    if (typeof global.postToBackend !== 'function' || !(global.AppState && global.AppState.gasEndpoint)) return existing;
    if (state.loadingEventId === eventId) return existing;

    state.loadingEventId = eventId;
    delete state.fetchErrorByEvent[eventId];
    renderCorrelationBanner(eventId, null, { loading: true });

    try {
      const res = await global.postToBackend('GET_EVENT_REGISTRATIONS', { eventId: eventId });
      const data = res && res.data ? res.data : {};
      const rows = Array.isArray(data.registrations) ? data.registrations : (Array.isArray(data.attendees) ? data.attendees : []);
      state.fetchedEventIds.add(eventId);
      if (rows.length > 0) {
        const normalized = rows.map(function (r) {
          return Object.assign({}, r, { school: r.school || r.schoolName || '', schoolName: r.schoolName || r.school || '' });
        });
        try { localStorage.setItem('twp_onsite_attendees_' + eventId, JSON.stringify(normalized)); }
        catch (storageErr) { console.warn('[SalesImpact] Could not cache attendees:', storageErr); }
        return normalized;
      }
      if (res && res.status === 'SUCCESS' && eventId !== 'EVT-20261116-5111') {
        localStorage.removeItem('twp_onsite_attendees_' + eventId);
        return [];
      }
      return existing;
    } catch (err) {
      state.fetchErrorByEvent[eventId] = 'ดึงรายชื่อผู้เข้าร่วมจาก Cloud ไม่สำเร็จ: ' + (err && err.message ? err.message : err);
      console.warn('[SalesImpact] Cloud registration fetch failed:', err);
      return existing;
    } finally {
      if (state.loadingEventId === eventId) state.loadingEventId = '';
    }
  }

  function normalizeProvince(p) {
    let s = String(p || '').trim().replace(/^(จังหวัด|จ\.)\s*/i, '').replace(/\s+/g, '');
    if (s === 'กทม' || s === 'กทม.' || s.toLowerCase() === 'bangkok') return 'กรุงเทพมหานคร';
    return s;
  }

  function detectProvinceMismatch(req, schoolList) {
    const evtProv = normalizeProvince(req && req.province);
    if (!evtProv || !Array.isArray(schoolList) || schoolList.length < 2) return null;
    const counts = {};
    let totalWithProv = 0;
    let mismatchCount = 0;
    schoolList.forEach(function (s) {
      const p = normalizeProvince(s && s.province);
      if (!p) return;
      totalWithProv++;
      counts[p] = (counts[p] || 0) + 1;
      if (p !== evtProv) mismatchCount++;
    });
    if (totalWithProv < 2 || (mismatchCount / totalWithProv) < 0.6) return null;
    let dominantProvince = '', dominantCount = 0;
    Object.keys(counts).forEach(function (p) {
      if (p !== evtProv && counts[p] > dominantCount) { dominantProvince = p; dominantCount = counts[p]; }
    });
    return dominantProvince ? { eventProvince: evtProv, dominantProvince: dominantProvince, mismatchCount: mismatchCount, totalWithProv: totalWithProv } : null;
  }

  // ------------------- RECONCILIATION & CORRELATION ENGINE -------------------
  function matchSchoolInLedger(key, ledgerMap) {
    if (!ledgerMap || ledgerMap.size === 0 || !key || key === 'unspecified') return null;
    if (ledgerMap.has(key)) return ledgerMap.get(key);
    if (key.length < 4) return null;
    let best = null, bestDiff = Infinity;
    ledgerMap.forEach(function (v, k) {
      if (k.length >= 4 && (k.includes(key) || key.includes(k))) {
        const diff = Math.abs(k.length - key.length);
        if (diff < bestDiff) { bestDiff = diff; best = v; }
      }
    });
    return best;
  }

  function analyzeEvent(eventId, attendeesList) {
    const req = (global.AppState && Array.isArray(global.AppState.requests))
      ? global.AppState.requests.find(function (r) { return r.eventId === eventId; }) : null;
    const list = Array.isArray(attendeesList) ? attendeesList : getLocalAttendees(eventId);
    const ledger = state.ledgerMap || global.uploadedSalesLedgerData || null;
    const hasLedger = Boolean(ledger && ledger.size > 0);

    const rawCheckedIn = list.filter(function (a) { return a && a.checkinStatus === 'CHECKED_IN'; }).length;
    const autoAllRegistered = (list.length > 0 && rawCheckedIn === 0);
    const effectiveMode = state.modeOverrideByEvent[eventId] || (autoAllRegistered ? 'all_registered' : 'checked_in');
    const treatAllAsAttended = (effectiveMode === 'all_registered');

    const schoolMap = new Map();
    list.forEach(function (a) {
      const rawSchool = String((a && (a.school || a.schoolName)) || '').trim();
      const displayName = (rawSchool && rawSchool !== '-' && rawSchool !== 'ไม่ระบุ' && rawSchool !== 'ไม่ระบุโรงเรียน')
        ? rawSchool : 'ไม่ได้ระบุโรงเรียนหรือสังกัด';
      const key = normalizeSchoolKey(rawSchool);

      if (!schoolMap.has(key)) {
        const matchedSales = hasLedger ? matchSchoolInLedger(key, ledger) : null;
        schoolMap.set(key, {
          key: key, schoolName: displayName,
          province: (a && a.province) || (matchedSales ? matchedSales.province : ''),
          attendees: [], totalCount: 0, attendedCount: 0, noShowCount: 0,
          isPartner: Boolean(matchedSales),
          salesAmount: matchedSales ? (Number(matchedSales.amount) || 0) : 0,
          products: matchedSales ? (matchedSales.products || 'หนังสือแบบเรียน TWP') : '-',
          salesRep: matchedSales ? (matchedSales.salesRep || 'ทีมขายประจำเขต') : '-'
        });
      }
      const item = schoolMap.get(key);
      item.attendees.push(a);
      item.totalCount++;
      if (treatAllAsAttended || (a && a.checkinStatus === 'CHECKED_IN')) item.attendedCount++;
      else item.noShowCount++;
    });

    const schoolList = Array.from(schoolMap.values());
    const q1 = [], q2 = [], q3 = [], q4 = [];
    let partnerAttendedSales = 0, churnRiskSales = 0;

    schoolList.forEach(function (s) {
      if (s.isPartner) {
        if (s.attendedCount > 0) { q1.push(s); partnerAttendedSales += s.salesAmount; }
        else { q2.push(s); churnRiskSales += s.salesAmount; }
      } else {
        if (s.attendedCount > 0) q3.push(s); else q4.push(s);
      }
    });

    const budget = req ? (Number(req.actualBudget) || Number(req.estBudget) || 0) : 0;
    const targetSales = req ? (Number(req.targetSales) || 0) : 0;
    const provinceMismatch = detectProvinceMismatch(req, schoolList);
    return {
      eventId: eventId, req: req, attendeesList: list, hasLedger: hasLedger,
      rawCheckedIn: rawCheckedIn, autoAllRegistered: autoAllRegistered,
      effectiveMode: effectiveMode, treatAllAsAttended: treatAllAsAttended,
      schoolList: schoolList, q1HighLoyalty: q1, q2ChurnRisk: q2, q3HotProspects: q3, q4ColdLeads: q4,
      partnerAttendedSales: partnerAttendedSales, churnRiskSales: churnRiskSales,
      totalMatchedSales: partnerAttendedSales + churnRiskSales,
      budget: budget, targetSales: targetSales, provinceMismatch: provinceMismatch,
      roiMultiple: (budget > 0 && partnerAttendedSales > 0) ? (partnerAttendedSales / budget) : 0,
      targetCoveragePct: (targetSales > 0 && partnerAttendedSales > 0) ? Math.round((partnerAttendedSales / targetSales) * 100) : 0,
      partnerSharePct: schoolList.length > 0 ? Math.round(((q1.length + q2.length) / schoolList.length) * 100) : 0
    };
  }

  // ------------------- CORRELATION & MODE BANNER UI -------------------
  function renderCorrelationBanner(eventId, analysis, opts) {
    const box = document.getElementById('salesImpactCorrelationBar');
    if (!box) return;
    if ((opts && opts.loading) || state.loadingEventId === eventId || state.ledgerLoading) {
      box.className = 'bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs text-blue-800';
      box.innerHTML = '<div class="flex items-center gap-2 font-bold"><i class="fa-solid fa-spinner fa-spin text-blue-600"></i><span>กำลังซิงค์รายชื่อผู้เข้าร่วมอบรมจาก Google Sheets และไฟล์ประวัติยอดขาย (TWP_Sales_Ledger_2026.xlsx)...</span></div>';
      return;
    }
    if (!analysis) { box.className = 'hidden'; box.innerHTML = ''; return; }

    const isAllReg = analysis.treatAllAsAttended;
    const modeLabel = isAllReg
      ? 'โหมดนับผู้ลงทะเบียนทั้งหมดเป็นผู้เข้าร่วม (เหมาะกับงานที่จบแล้ว/นำเข้าไฟล์ Excel)'
      : 'โหมดนับเฉพาะผู้เช็กชื่อหน้างานจริง (Checked-In)';
    const nextMode = isAllReg ? 'checked_in' : 'all_registered';
    const toggleBtnText = isAllReg ? 'สลับเป็นนับเฉพาะ Checked-In' : 'สลับเป็นนับผู้ลงทะเบียนทั้งหมด';
    const autoHint = (analysis.autoAllRegistered && isAllReg)
      ? '<span class="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2 py-0.5 rounded-full">สลับอัตโนมัติ (พบเช็กชื่อ 0 ท่านจาก ' + fmtNum(analysis.attendeesList.length) + ' ท่าน)</span>' : '';
    const fetchErr = state.fetchErrorByEvent[eventId] || state.ledgerError;
    const errBanner = fetchErr
      ? '<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[11px] flex items-center justify-between gap-2"><span><i class="fa-solid fa-triangle-exclamation mr-1"></i>' + esc(fetchErr) + '</span><button type="button" onclick="TWPSalesImpactEngine.refreshCurrentEvent(true)" class="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-[10px] font-bold cursor-pointer">ลองใหม่</button></div>' : '';
    const emptyNotice = analysis.attendeesList.length === 0
      ? '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2"><span><i class="fa-solid fa-circle-info mr-1.5 text-amber-600"></i>โครงการ <strong>' + esc(eventId) + '</strong> ยังไม่มีรายชื่อผู้ลงทะเบียนในระบบ (0 ท่าน)</span><button type="button" onclick="TWPSalesImpactEngine.refreshCurrentEvent(true)" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[11px] font-bold cursor-pointer shrink-0">โหลดจาก Cloud อีกครั้ง</button></div>' : '';
    const pm = analysis.provinceMismatch;
    const mismatchBanner = pm
      ? '<div class="p-3 rounded-xl bg-orange-50 border-2 border-orange-300 text-orange-950 text-xs flex items-start gap-2"><i class="fa-solid fa-triangle-exclamation text-orange-600 mt-0.5 shrink-0"></i><span><strong>แจ้งเตือนรายชื่อผิดพื้นที่ (Data Mismatch Guard):</strong> โครงการนี้ระบุจังหวัด <strong>' + esc(pm.eventProvince) + '</strong> แต่โรงเรียนในรายชื่อส่วนใหญ่อยู่จังหวัด <strong>' + esc(pm.dominantProvince) + '</strong> (' + fmtNum(pm.mismatchCount) + '/' + fmtNum(pm.totalWithProv) + ' แห่ง) — กรุณาตรวจสอบว่านำเข้าไฟล์รายชื่อถูกโครงการหรือไม่</span></div>' : '';
    const roiText = analysis.roiMultiple > 0 ? analysis.roiMultiple.toFixed(1) + ' เท่าของงบอบรม' : (analysis.budget > 0 ? 'ยังไม่มีคู่ค้าเดิมแมตช์' : 'ยังไม่ระบุงบอบรม');
    const q3Teachers = analysis.q3HotProspects.reduce(function (a, s) { return a + s.attendedCount; }, 0);

    box.className = 'bg-white border border-indigo-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3';
    box.innerHTML =
      '<div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">' +
        '<div class="flex flex-wrap items-center gap-2"><span class="text-xs font-extrabold text-indigo-950 flex items-center gap-1.5"><i class="fa-solid fa-diagram-project text-indigo-600"></i>สรุปความสัมพันธ์ยอดขายกับโครงการ (Sales Correlation & ROI)</span>' + autoHint + '</div>' +
        '<div class="flex flex-wrap items-center gap-2"><span class="text-[11px] text-slate-600 font-medium">' + esc(modeLabel) + '</span><button type="button" onclick="TWPSalesImpactEngine.setAttendanceMode(\'' + esc(eventId) + '\', \'' + nextMode + '\')" class="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-xl text-[11px] font-bold transition cursor-pointer"><i class="fa-solid fa-repeat mr-1"></i>' + esc(toggleBtnText) + '</button></div>' +
      '</div>' + errBanner + mismatchBanner + emptyNotice +
      '<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">' +
        '<div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-blue-700">ยอดขายคู่ค้าเดิมที่เข้าร่วม (Q1)</div><div class="text-lg font-black text-blue-950 font-mono mt-0.5">' + fmtNum(analysis.partnerAttendedSales) + ' บ.</div><div class="text-[10px] text-blue-700">จับคู่ติด ' + fmtNum(analysis.q1HighLoyalty.length) + ' โรงเรียน (สัดส่วนคู่ค้า ' + analysis.partnerSharePct + '%)</div></div>' +
        '<div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-emerald-700">โอกาสขยายโรงเรียนใหม่ (Q3)</div><div class="text-lg font-black text-emerald-950 font-mono mt-0.5">' + fmtNum(analysis.q3HotProspects.length) + ' โรงเรียน</div><div class="text-[10px] text-emerald-700">ครูเข้าร่วม ' + fmtNum(q3Teachers) + ' ท่าน (ยังไม่เคยซื้อ)</div></div>' +
        '<div class="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-indigo-700">เทียบเป้ายอดขายโครงการ</div><div class="text-lg font-black text-indigo-950 font-mono mt-0.5">' + fmtNum(analysis.targetSales) + ' บ.</div><div class="text-[10px] text-indigo-700">ฐานคู่ค้าเดิมครอบคลุม ' + analysis.targetCoveragePct + '% ของเป้า</div></div>' +
        '<div class="bg-amber-50/70 border border-amber-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-amber-800">เทียบงบอบรม (' + fmtNum(analysis.budget) + ' บ.)</div><div class="text-lg font-black text-amber-950 font-mono mt-0.5">' + esc(roiText) + '</div><div class="text-[10px] text-amber-800">ยอดขายรวมทุกคู่ค้าในงาน ' + fmtNum(analysis.totalMatchedSales) + ' บ.</div></div>' +
      '</div>';
  }

  function setAttendanceMode(eventId, mode) {
    state.modeOverrideByEvent[eventId] = mode;
    if (typeof global.renderSalesImpactDashboard === 'function') global.renderSalesImpactDashboard(true);
  }

  async function hydrateAndRefresh(eventId, forceRefresh) {
    const targetId = eventId || global.currentSalesImpactEventId || 'EVT-20261116-5111';
    const needLedger = (!state.ledgerMap && !state.autoLedgerAttempted) || forceRefresh;
    const needRoster = forceRefresh || !state.fetchedEventIds.has(targetId);
    if (!needLedger && !needRoster) return;
    renderCorrelationBanner(targetId, null, { loading: true });
    await Promise.all([
      needLedger ? ensureSalesLedgerLoaded(Boolean(forceRefresh)) : Promise.resolve(true),
      needRoster ? ensureEventAttendeesLoaded(targetId, Boolean(forceRefresh)) : Promise.resolve([])
    ]);
    if (typeof global.renderSalesImpactDashboard === 'function') global.renderSalesImpactDashboard(true);
  }

  function refreshCurrentEvent(forceRefresh) {
    const eid = global.currentSalesImpactEventId || document.getElementById('salesImpactEventSelect')?.value || 'EVT-20261116-5111';
    return hydrateAndRefresh(eid, forceRefresh !== false);
  }

  global.TWPSalesImpactEngine = {
    VERSION: VERSION,
    normalizeSchoolKey: normalizeSchoolKey,
    normalizeProvince: normalizeProvince,
    detectProvinceMismatch: detectProvinceMismatch,
    parseLedgerWorkbookBuffer: parseLedgerWorkbookBuffer,
    ensureSalesLedgerLoaded: ensureSalesLedgerLoaded,
    clearLedgerCache: clearLedgerCache,
    ensureEventAttendeesLoaded: ensureEventAttendeesLoaded,
    getLocalAttendees: getLocalAttendees,
    analyzeEvent: analyzeEvent,
    renderCorrelationBanner: renderCorrelationBanner,
    setAttendanceMode: setAttendanceMode,
    hydrateAndRefresh: hydrateAndRefresh,
    refreshCurrentEvent: refreshCurrentEvent
  };
})(window);
