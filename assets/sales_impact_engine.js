/**
 * TWP Sales Impact, Correlation & Churn Intelligence Engine (v1.22.95)
 * Strict Module-First & Strangler Rule (<= 500 lines):
 *  1. Ultra-fast pre-indexed JSON ledger (data/TWP_Sales_Ledger_2026.json, < 50ms) + fast SheetJS array parser
 *  2. Strict customer-code + region (พื้นที่) + school-only (กลุ่ม ลค/ลค = โรงเรียน) grouping (0 false substrings)
 *  3. Safe same-person walk-in deduplication (normalized name + email/phone) & Thai/English school aliases
 *  4. Auto-hydrates Cloud registrations (GET_EVENT_REGISTRATIONS), caches in IndexedDB v2, + Province Mismatch Guard
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.95';
  const IDB_NAME = 'twp_sales_analytics_db', IDB_STORE = 'ledger_cache', IDB_KEY = 'sales_ledger_v2';
  const DEFAULT_LEDGER_JSON_URL = 'data/TWP_Sales_Ledger_2026.json?v=' + VERSION;
  const DEFAULT_LEDGER_URL = 'data/TWP_Sales_Ledger_2026.xlsx';

  const SCHOOL_ALIASES = {
    nanoi: 'นาน้อย', nanoischool: 'นาน้อย',
    chiangraimunicipalityschool6: 'เทศบาล6นครเชียงราย', chiangraimunicipality6: 'เทศบาล6นครเชียงราย',
    mengraimaharajwitthayakhom: 'เม็งรายมหาราชวิทยาคม', mengraimaharaj: 'เม็งรายมหาราชวิทยาคม',
    mengraimaharajwittayakhom: 'เม็งรายมหาราชวิทยาคม', samakkhiwitthayakhom: 'สามัคคีวิทยาคม',
    damrongratsongkroh: 'ดำรงราษฎร์สงเคราะห์', chiangraiwitthayakhom: 'เชียงรายวิทยาคม', nariratphrae: 'นารีรัตน์จังหวัดแพร่'
  };
  const ALIAS_DISPLAY = {
    'นาน้อย': 'โรงเรียนนาน้อย', 'เทศบาล6นครเชียงราย': 'โรงเรียนเทศบาล 6 นครเชียงราย', 'เม็งรายมหาราชวิทยาคม': 'โรงเรียนเม็งรายมหาราชวิทยาคม'
  };
  const PROVINCE_AREA_GROUPS = {
    'กทม.': ['กรุงเทพมหานคร', 'กรุงเทพ'],
    'ภาคเหนือ': ['เชียงราย', 'เชียงใหม่', 'น่าน', 'พะเยา', 'แพร่', 'แม่ฮ่องสอน', 'ลำปาง', 'ลำพูน', 'อุตรดิตถ์', 'ตาก', 'สุโขทัย', 'พิษณุโลก', 'พิจิตร', 'กำแพงเพชร', 'เพชรบูรณ์', 'นครสวรรค์', 'อุทัยธานี'],
    'ภาคอีสาน': ['กาฬสินธุ์', 'ขอนแก่น', 'ชัยภูมิ', 'นครพนม', 'นครราชสีมา', 'บึงกาฬ', 'บุรีรัมย์', 'มหาสารคาม', 'มุกดาหาร', 'ยโสธร', 'ร้อยเอ็ด', 'เลย', 'ศรีสะเกษ', 'สกลนคร', 'สุรินทร์', 'หนองคาย', 'หนองบัวลำภู', 'อำนาจเจริญ', 'อุดรธานี', 'อุบลราชธานี'],
    'ภาคใต้': ['กระบี่', 'ชุมพร', 'ตรัง', 'นครศรีธรรมราช', 'นราธิวาส', 'ปัตตานี', 'พังงา', 'พัทลุง', 'ภูเก็ต', 'ระนอง', 'สตูล', 'สงขลา', 'สุราษฎร์ธานี', 'ยะลา']
  };

  const state = {
    ledgerMap: null, ledgerIndex: null, ledgerMeta: null, ledgerLoading: false, ledgerError: '',
    autoLedgerAttempted: false, fetchedEventIds: new Set(), loadingEventId: '', fetchErrorByEvent: {}, modeOverrideByEvent: {}
  };

  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtNum = n => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });

  function normalizeSchoolKey(raw) {
    if (!raw) return 'unspecified';
    let s = String(raw).trim();
    if (!s || s === '-' || s === 'ไม่ระบุ' || s === 'ไม่ได้ระบุ' || s === 'ไม่ระบุโรงเรียน') return 'unspecified';
    s = s.replace(/["'“”‘’`()\[\]{}]/g, ' ')
      .replace(/^(โรงเรียน|โรวเรียน|โรงเรัยน|โรงเรีนน|ร\.ร\.|รร\.|วิทยาลัย|สถาบัน|มหาวิทยาลัย|ศูนย์การศึกษา)\s*/gi, '')
      .replace(/\s+(school|high\s*school|witthaya|wittaya)$/i, '')
      .replace(/\s+/g, '').trim().toLowerCase();
    return SCHOOL_ALIASES[s] || s || 'unspecified';
  }

  function normalizeProvince(p) { const s = String(p || '').trim().replace(/^(จังหวัด|จ\.)\s*/i, '').replace(/\s+/g, ''); return (s === 'กทม' || s === 'กทม.' || s.toLowerCase() === 'bangkok') ? 'กรุงเทพมหานคร' : s; }
  function provinceToSalesArea(province) { const p = normalizeProvince(province); if (!p) return ''; for (const area of Object.keys(PROVINCE_AREA_GROUPS)) if (PROVINCE_AREA_GROUPS[area].indexOf(p) !== -1) return area; return 'ภาคกลาง'; }
  const normalizePersonName = raw => String(raw || '').trim().toLowerCase().replace(/^(นางสาว|น\.ส\.|นาย|นาง|ว่าที่\s*ร\.ต\.|ดร\.|ผศ\.ดร\.|รศ\.ดร\.|ศ\.ดร\.|ผศ\.|รศ\.|ศ\.|ครู|อ\.|mr\.?|mrs\.?|ms\.?|miss|dr\.?)\s*/gi, '').replace(/\s+/g, '');
  function normalizePhoneDigits(raw) { let d = String(raw || '').replace(/\D/g, ''); if (d.length === 9 && d[0] !== '0') d = '0' + d; if (d.indexOf('66') === 0 && d.length === 11) d = '0' + d.slice(2); return d; }

  function deduplicateAttendees(list) {
    if (!Array.isArray(list) || list.length <= 1) return { list: Array.isArray(list) ? list : [], mergedCount: 0 };
    const kept = [], byName = new Map();
    let mergedCount = 0;
    for (let i = 0; i < list.length; i++) {
      const row = list[i];
      if (!row) continue;
      const nName = normalizePersonName(row.nameTh || row.nameEn || '');
      const email = String(row.email || '').trim().toLowerCase();
      const phone = normalizePhoneDigits(row.phone || '');
      let existing = null;
      if (nName && nName.length >= 4 && byName.has(nName)) {
        const cands = byName.get(nName);
        for (let j = 0; j < cands.length; j++) {
          const c = cands[j], cEmail = String(c.email || '').trim().toLowerCase(), cPhone = normalizePhoneDigits(c.phone || '');
          if ((email && cEmail && email === cEmail) || (phone.length >= 9 && cPhone.length >= 9 && phone === cPhone)) { existing = c; break; }
        }
      }
      if (existing) {
        mergedCount++;
        const curSc = String(existing.school || existing.schoolName || '').trim(), newSc = String(row.school || row.schoolName || '').trim();
        if (newSc.length > curSc.length) { existing.school = newSc; existing.schoolName = newSc; }
        if (row.checkinStatus === 'CHECKED_IN') existing.checkinStatus = 'CHECKED_IN';
        if (!existing.email && row.email) existing.email = row.email;
        if (!existing.phone && row.phone) existing.phone = row.phone;
      } else {
        const clone = Object.assign({}, row); kept.push(clone);
        if (nName && nName.length >= 4) { if (!byName.has(nName)) byName.set(nName, []); byName.get(nName).push(clone); }
      }
    }
    return { list: kept, mergedCount: mergedCount };
  }

  // ------------------- INDEXEDDB LEDGER CACHE (v2) -------------------
  function withIdbStore(mode, fn) {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = e => { const db = e.target.result; if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE); };
      req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
      req.onsuccess = () => { const tx = req.result.transaction(IDB_STORE, mode); fn(tx.objectStore(IDB_STORE), tx, resolve, reject); };
    });
  }

  const readLedgerFromIdb = () => withIdbStore('readonly', (s, _t, res, rej) => { const r = s.get(IDB_KEY); r.onsuccess = () => res(r.result || null); r.onerror = () => rej(r.error); }).catch(() => null);
  const writeLedgerToIdb = (meta, records) => withIdbStore('readwrite', (s, tx, res, rej) => { s.put({ meta, records, savedAt: Date.now(), version: VERSION }, IDB_KEY); tx.oncomplete = () => res(true); tx.onerror = () => rej(tx.error); }).catch(() => false);
  const clearLedgerInIdb = () => withIdbStore('readwrite', (s, tx, res) => { s.delete(IDB_KEY); tx.oncomplete = () => res(true); tx.onerror = () => res(false); }).catch(() => false);
  const syncLegacyGlobals = () => { global.uploadedSalesLedgerData = state.ledgerMap; global.uploadedSalesLedgerMeta = state.ledgerMeta; };

  // ------------------- LEDGER INDEX BUILDER (< 10ms) -------------------
  function buildLedgerIndexFromRecords(records, meta) {
    const byKey = new Map(), byCode = new Map(), flatMap = new Map(), allRecords = [];
    let totalAmount = 0;
    for (let i = 0; i < records.length; i++) {
      const r = records[i];
      if (!r) continue;
      const schoolName = String(r.n || r.schoolName || '').trim();
      if (!schoolName) continue;
      const cleanKey = normalizeSchoolKey(schoolName);
      if (cleanKey === 'unspecified') continue;
      const rec = {
        customerCode: String(r.c || r.customerCode || '').trim(), schoolName, cleanKey,
        area: String(r.a || r.area || r.province || '').trim(), province: String(r.a || r.area || r.province || '').trim(),
        affiliation: String(r.af || r.affiliation || '').trim(), salesRep: String(r.s || r.salesRep || 'ทีมขายประจำเขต').trim(),
        amount: Number(r.m != null ? r.m : r.amount) || 0, products: String(r.p || r.products || 'ชุดแบบเรียน TWP').trim(), year: String(r.y || r.year || '2026').trim()
      };
      totalAmount += rec.amount; allRecords.push(rec);
      if (!byKey.has(cleanKey)) byKey.set(cleanKey, []);
      byKey.get(cleanKey).push(rec);
      if (rec.customerCode) byCode.set(rec.customerCode, rec);
      flatMap.set(rec.customerCode || (cleanKey + '|' + rec.area), rec);
    }
    state.ledgerIndex = { byKey, byCode, allRecords }; state.ledgerMap = flatMap;
    state.ledgerMeta = Object.assign({ fileName: 'TWP_Sales_Ledger_2026', year: '2026' }, meta || {}, { rowCount: allRecords.length, totalAmount: Math.round(totalAmount * 100) / 100 });
    state.ledgerError = ''; syncLegacyGlobals();
    return { map: flatMap, index: state.ledgerIndex, meta: state.ledgerMeta };
  }

  function findHeaderCol(headers, patterns) {
    for (let i = 0; i < headers.length; i++) {
      const h = String(headers[i] || '').toLowerCase().trim();
      for (let p = 0; p < patterns.length; p++) if (h.indexOf(patterns[p]) !== -1) return i;
    }
    return -1;
  }

  function parseLedgerWorkbookBuffer(buffer, fileName) {
    if (typeof global.XLSX === 'undefined') throw new Error('ไลบรารี SheetJS (XLSX) ยังไม่พร้อมใช้งาน');
    const t0 = Date.now();
    const wb = global.XLSX.read(new Uint8Array(buffer), {
      type: 'array', cellStyles: false, cellFormula: false, cellHTML: false, cellNF: false, sheetStubs: false
    });
    const rows = global.XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true, defval: '' });
    if (!rows || rows.length < 2) throw new Error('ไฟล์ยอดขายไม่มีข้อมูล');

    const hdr = rows[0];
    const colCode = findHeaderCol(hdr, ['รหัส ลค', 'customer_code', 'รหัสลูกค้า']), colName = findHeaderCol(hdr, ['ชื่อ ลค', 'โรงเรียน', 'school', 'customer', 'ลูกค้า']);
    const colAmt = findHeaderCol(hdr, ['รวมเงิน', 'ยอดขาย', 'sales', 'amount', 'มูลค่า']), colProd = findHeaderCol(hdr, ['ชื่อสินค้า', 'สินค้า', 'product']);
    const colRep = findHeaderCol(hdr, ['ชื่อพนง ขาย', 'พนง ขาย', 'rep', 'เซลส์']), colGrp = findHeaderCol(hdr, ['กลุ่ม ลค', 'ประเภทลูกค้า', 'customer_group']);
    const colArea = findHeaderCol(hdr, ['พื้นที่', 'จังหวัด', 'province', 'region']), colAff = findHeaderCol(hdr, ['สังกัด', 'affiliation']), colYr = findHeaderCol(hdr, ['yyear', 'ปี', 'year']);
    if (colName === -1 || colAmt === -1) throw new Error('ไม่พบคอลัมน์ "ชื่อ ลค/ลค" หรือ "รวมเงิน" ในไฟล์ Excel');

    const grouped = new Map(), yearsSet = new Set();
    let rawRows = 0, schoolRows = 0;
    const cellStr = (row, idx) => (idx !== -1 && row[idx] != null) ? String(row[idx]).trim() : '';
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      if (!r || !r.length) continue;
      const school = cellStr(r, colName), code = cellStr(r, colCode);
      if (!school && !code) continue;
      rawRows++;
      const grp = cellStr(r, colGrp);
      if (colGrp !== -1 && grp && grp !== 'โรงเรียน') continue;
      if (!school || school === '-' || school.indexOf('หน้าร้าน') !== -1) continue;
      schoolRows++;
      const area = cellStr(r, colArea), aff = cellStr(r, colAff), rep = cellStr(r, colRep), prod = cellStr(r, colProd), yr = cellStr(r, colYr) || '2026';
      const rawAmt = r[colAmt], num = typeof rawAmt === 'number' ? rawAmt : parseFloat(String(rawAmt || '0').replace(/,/g, ''));
      const amount = isNaN(num) ? 0 : num;
      if (yr) yearsSet.add(yr);
      const gKey = code || (normalizeSchoolKey(school) + '|' + area);
      let entry = grouped.get(gKey);
      if (!entry) { entry = { c: code, n: school, a: area, af: aff, s: rep || 'ทีมขายประจำเขต', m: 0, prods: new Set(), y: yr }; grouped.set(gKey, entry); }
      entry.m += amount;
      if (prod && entry.prods.size < 3) entry.prods.add(prod);
      if (rep && rep !== 'ส่วนกลาง' && (!entry.s || entry.s === 'ทีมขายประจำเขต' || entry.s === 'ส่วนกลาง')) entry.s = rep;
    }

    const compact = [];
    grouped.forEach(v => compact.push({ c: v.c, n: v.n, a: v.a, af: v.af, s: v.s, m: Math.round(v.m * 100) / 100, p: Array.from(v.prods).join(', ') || 'ชุดแบบเรียน TWP', y: v.y }));
    const built = buildLedgerIndexFromRecords(compact, {
      fileName: fileName || 'TWP_Sales_Ledger_2026.xlsx', rawRows, schoolRows,
      year: Array.from(yearsSet).sort().join(',') || '2026', sourceType: 'XLSX_UPLOAD', parseMs: Date.now() - t0
    });
    writeLedgerToIdb(built.meta, compact);
    return built;
  }

  async function ensureSalesLedgerLoaded(forceReload) {
    if (!forceReload && state.ledgerIndex && state.ledgerMap && state.ledgerMap.size > 0) { syncLegacyGlobals(); return true; }
    if (state.ledgerLoading) return false;
    state.ledgerLoading = true;
    state.ledgerError = '';
    try {
      const t0 = Date.now();
      if (!forceReload) {
        const cached = await readLedgerFromIdb();
        if (cached && cached.version === VERSION && Array.isArray(cached.records) && cached.records.length > 0) {
          buildLedgerIndexFromRecords(cached.records, Object.assign({}, cached.meta, { parseMs: Date.now() - t0, sourceType: 'IDB_CACHE' }));
          return true;
        }
      }
      state.autoLedgerAttempted = true;
      const jsonResp = await fetch(DEFAULT_LEDGER_JSON_URL);
      if (jsonResp.ok) {
        const payload = await jsonResp.json();
        if (payload && Array.isArray(payload.records) && payload.records.length > 0) {
          const built = buildLedgerIndexFromRecords(payload.records, {
            fileName: payload.sourceFile || 'TWP_Sales_Ledger_2026.xlsx', rawRows: payload.rawRows || payload.records.length,
            schoolRows: payload.schoolRows || payload.records.length, year: payload.year || '2026',
            sourceType: 'PREINDEXED_JSON', parseMs: Date.now() - t0
          });
          writeLedgerToIdb(built.meta, payload.records);
          return true;
        }
      }
      const xlsxResp = await fetch(DEFAULT_LEDGER_URL);
      if (!xlsxResp.ok) throw new Error('HTTP ' + xlsxResp.status);
      parseLedgerWorkbookBuffer(await xlsxResp.arrayBuffer(), 'TWP_Sales_Ledger_2026.xlsx');
      return true;
    } catch (err) {
      state.ledgerError = 'ไม่สามารถโหลดไฟล์ยอดขายอัตโนมัติได้ (' + (err && err.message ? err.message : 'offline') + ') — กดปุ่มเลือกไฟล์ยอดขายด้านล่างได้ทันที';
      return false;
    } finally {
      state.ledgerLoading = false;
    }
  }

  function clearLedgerCache() {
    state.ledgerMap = null; state.ledgerIndex = null; state.ledgerMeta = null; state.autoLedgerAttempted = true;
    syncLegacyGlobals(); clearLedgerInIdb();
  }

  // ------------------- CLOUD REGISTRATION AUTO-HYDRATION -------------------
  function getLocalAttendees(eventId) {
    const raw = localStorage.getItem('twp_onsite_attendees_' + eventId);
    if (raw) {
      try { const p = JSON.parse(raw); if (Array.isArray(p) && p.length > 0) return p; } catch (err) { console.warn('[SalesImpact] local cache parse error:', err && err.message); }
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
    state.loadingEventId = eventId; delete state.fetchErrorByEvent[eventId];
    renderCorrelationBanner(eventId, null, { loading: true });
    try {
      const res = await global.postToBackend('GET_EVENT_REGISTRATIONS', { eventId });
      const data = res && res.data ? res.data : {};
      const rows = Array.isArray(data.registrations) ? data.registrations : (Array.isArray(data.attendees) ? data.attendees : []);
      state.fetchedEventIds.add(eventId);
      if (rows.length > 0) {
        const normalized = rows.map(r => Object.assign({}, r, { school: r.school || r.schoolName || '', schoolName: r.schoolName || r.school || '' }));
        try { localStorage.setItem('twp_onsite_attendees_' + eventId, JSON.stringify(normalized)); } catch (err) { console.warn('[SalesImpact] local cache write skipped:', err && err.message); }
        return normalized;
      }
      if (res && res.status === 'SUCCESS' && eventId !== 'EVT-20261116-5111') {
        localStorage.removeItem('twp_onsite_attendees_' + eventId);
        return [];
      }
      return existing;
    } catch (err) {
      state.fetchErrorByEvent[eventId] = 'ดึงรายชื่อผู้เข้าร่วมจาก Cloud ไม่สำเร็จ: ' + (err && err.message ? err.message : err);
      return existing;
    } finally {
      if (state.loadingEventId === eventId) state.loadingEventId = '';
    }
  }

  function detectProvinceMismatch(req, schoolList) {
    const evtProv = normalizeProvince(req && req.province), evtArea = provinceToSalesArea(evtProv);
    if (!evtProv || !Array.isArray(schoolList) || schoolList.length < 2) return null;
    const counts = {}; let totalWithProv = 0, mismatchCount = 0;
    schoolList.forEach(s => {
      const p = normalizeProvince(s && s.province);
      if (!p || p === evtArea || p === 'ส่วนกลาง') return;
      totalWithProv++; counts[p] = (counts[p] || 0) + 1;
      if (p !== evtProv && provinceToSalesArea(p) !== evtArea) mismatchCount++;
    });
    if (totalWithProv < 2 || (mismatchCount / totalWithProv) < 0.6) return null;
    let dominantProvince = '', dominantCount = 0;
    Object.keys(counts).forEach(p => { if (p !== evtProv && counts[p] > dominantCount) { dominantProvince = p; dominantCount = counts[p]; } });
    return dominantProvince ? { eventProvince: evtProv, dominantProvince, mismatchCount, totalWithProv } : null;
  }

  // ------------------- PRECISION REGION-AWARE MATCHER (0 FALSE SUBSTRINGS) -------------------
  function boundedLevenshtein(a, b, maxDist) {
    if (Math.abs(a.length - b.length) > maxDist) return maxDist + 1;
    const prev = new Array(b.length + 1), curr = new Array(b.length + 1);
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      curr[0] = i; let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (curr[j] < rowMin) rowMin = curr[j];
      }
      if (rowMin > maxDist) return maxDist + 1;
      for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
    }
    return prev[b.length];
  }

  function pickBestRegionCandidate(candidates, eventArea) {
    if (!candidates || candidates.length === 0) return null;
    if (eventArea) {
      const sameArea = candidates.filter(c => c.area === eventArea);
      if (sameArea.length === 1) return sameArea[0];
      if (sameArea.length > 1) return sameArea.sort((a, b) => b.amount - a.amount)[0];
      const central = candidates.filter(c => c.area === 'ส่วนกลาง');
      if (central.length === 1) return central[0];
    }
    return candidates.length === 1 ? candidates[0] : null;
  }

  function matchSchoolInLedger(key, ledgerIndex, eventArea) {
    if (!ledgerIndex || !ledgerIndex.byKey || ledgerIndex.byKey.size === 0 || !key || key === 'unspecified') return null;
    if (ledgerIndex.byKey.has(key)) {
      const exactHit = pickBestRegionCandidate(ledgerIndex.byKey.get(key), eventArea);
      if (exactHit) return Object.assign({ matchType: 'EXACT' }, exactHit);
    }
    if (key.length >= 12) {
      let best = null, bestDist = 3;
      const pool = ledgerIndex.allRecords;
      for (let i = 0; i < pool.length; i++) {
        const rec = pool[i];
        if (eventArea && rec.area && rec.area !== eventArea && rec.area !== 'ส่วนกลาง') continue;
        if (Math.abs(rec.cleanKey.length - key.length) > 2) continue;
        const dist = boundedLevenshtein(key, rec.cleanKey, 2);
        if (dist < bestDist) { bestDist = dist; best = rec; if (dist === 1) break; }
      }
      if (best) return Object.assign({ matchType: 'FUZZY_SPELLING' }, best);
    }
    return null;
  }

  function analyzeEvent(eventId, attendeesList) {
    const t0 = Date.now();
    const req = (global.AppState && Array.isArray(global.AppState.requests)) ? global.AppState.requests.find(r => r.eventId === eventId) : null;
    const rawList = Array.isArray(attendeesList) ? attendeesList : getLocalAttendees(eventId);
    const dedup = deduplicateAttendees(rawList), list = dedup.list;
    const hasLedger = Boolean(state.ledgerIndex && state.ledgerIndex.byKey && state.ledgerIndex.byKey.size > 0);
    const eventArea = provinceToSalesArea(req && req.province);
    const rawCheckedIn = list.filter(a => a && a.checkinStatus === 'CHECKED_IN').length;
    const autoAllRegistered = (list.length > 0 && rawCheckedIn === 0);
    const effectiveMode = state.modeOverrideByEvent[eventId] || (autoAllRegistered ? 'all_registered' : 'checked_in');
    const treatAllAsAttended = (effectiveMode === 'all_registered');

    const schoolMap = new Map();
    list.forEach(a => {
      const rawSchool = String((a && (a.school || a.schoolName)) || '').trim();
      const key = normalizeSchoolKey(rawSchool);
      const displayName = ALIAS_DISPLAY[key] || ((rawSchool && rawSchool !== '-' && rawSchool !== 'ไม่ระบุ' && rawSchool !== 'ไม่ระบุโรงเรียน') ? rawSchool : 'ไม่ได้ระบุโรงเรียนหรือสังกัด');
      if (!schoolMap.has(key)) {
        const m = hasLedger ? matchSchoolInLedger(key, state.ledgerIndex, eventArea) : null;
        schoolMap.set(key, {
          key, schoolName: displayName, matchedSchoolName: m ? m.schoolName : '', customerCode: m ? m.customerCode : '',
          area: m ? m.area : eventArea, year: m ? m.year : '', matchType: m ? m.matchType : '', province: (a && a.province) || '',
          attendees: [], totalCount: 0, attendedCount: 0, noShowCount: 0, isPartner: Boolean(m),
          salesAmount: m ? (Number(m.amount) || 0) : 0, products: m ? (m.products || 'ชุดแบบเรียน TWP') : '-', salesRep: m ? (m.salesRep || 'ทีมขายประจำเขต') : '-'
        });
      }
      const item = schoolMap.get(key);
      if (rawSchool.length > item.schoolName.length && !ALIAS_DISPLAY[key] && /^[ก-๙]/.test(rawSchool)) item.schoolName = rawSchool;
      item.attendees.push(a); item.totalCount++;
      if (treatAllAsAttended || (a && a.checkinStatus === 'CHECKED_IN')) item.attendedCount++; else item.noShowCount++;
    });

    const schoolList = Array.from(schoolMap.values()).sort((a, b) => (b.salesAmount - a.salesAmount) || (b.attendedCount - a.attendedCount) || (b.totalCount - a.totalCount));
    const q1 = [], q2 = [], q3 = [], q4 = [];
    let partnerAttendedSales = 0, churnRiskSales = 0;
    schoolList.forEach(s => {
      if (s.isPartner) { if (s.attendedCount > 0) { q1.push(s); partnerAttendedSales += s.salesAmount; } else { q2.push(s); churnRiskSales += s.salesAmount; } }
      else { if (s.attendedCount > 0) q3.push(s); else q4.push(s); }
    });
    const budget = req ? (Number(req.actualBudget) || Number(req.estBudget) || 0) : 0;
    const targetSales = req ? (Number(req.targetSales) || 0) : 0;
    return {
      eventId, req, eventArea, attendeesList: list, rawAttendeeCount: rawList.length, duplicateMergedCount: dedup.mergedCount,
      hasLedger, analysisMs: Date.now() - t0, rawCheckedIn, autoAllRegistered, effectiveMode, treatAllAsAttended,
      schoolList, q1HighLoyalty: q1, q2ChurnRisk: q2, q3HotProspects: q3, q4ColdLeads: q4,
      partnerAttendedSales, churnRiskSales, totalMatchedSales: partnerAttendedSales + churnRiskSales,
      budget, targetSales, provinceMismatch: detectProvinceMismatch(req, schoolList),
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
      box.innerHTML = '<div class="flex items-center gap-2 font-bold"><i class="fa-solid fa-spinner fa-spin text-blue-600"></i><span>กำลังซิงค์รายชื่อผู้เข้าอบรมและฐานข้อมูลยอดขายโรงเรียน (Fast Index)...</span></div>';
      return;
    }
    if (!analysis) { box.className = 'hidden'; box.innerHTML = ''; return; }
    const isAllReg = analysis.treatAllAsAttended, nextMode = isAllReg ? 'checked_in' : 'all_registered';
    const modeLabel = isAllReg ? 'โหมดนับผู้ลงทะเบียนทั้งหมดเป็นผู้เข้าร่วม' : 'โหมดนับเฉพาะผู้เช็กชื่อหน้างานจริง (Checked-In)';
    const toggleBtnText = isAllReg ? 'สลับเป็นนับเฉพาะ Checked-In' : 'สลับเป็นนับผู้ลงทะเบียนทั้งหมด';
    const autoHint = (analysis.autoAllRegistered && isAllReg) ? '<span class="text-[10px] bg-amber-100 text-amber-900 border border-amber-300 font-bold px-2 py-0.5 rounded-full">สลับอัตโนมัติ (เช็กชื่อ 0/' + fmtNum(analysis.attendeesList.length) + ')</span>' : '';
    const dedupBadge = analysis.duplicateMergedCount > 0 ? '<span class="text-[10px] bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold px-2 py-0.5 rounded-full">ตัดรายชื่อซ้ำอัตโนมัติ ' + fmtNum(analysis.duplicateMergedCount) + ' รายการ</span>' : '';
    const areaBadge = analysis.eventArea ? '<span class="text-[10px] bg-indigo-100 text-indigo-900 border border-indigo-200 font-bold px-2 py-0.5 rounded-full">กรองพื้นที่: ' + esc(analysis.eventArea) + ' • ' + Math.max(1, analysis.analysisMs || 1) + ' ms</span>' : '';
    const fetchErr = state.fetchErrorByEvent[eventId] || state.ledgerError;
    const errBanner = fetchErr ? '<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[11px] flex items-center justify-between gap-2"><span><i class="fa-solid fa-triangle-exclamation mr-1"></i>' + esc(fetchErr) + '</span><button type="button" onclick="TWPSalesImpactEngine.refreshCurrentEvent(true)" class="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-[10px] font-bold cursor-pointer">ลองใหม่</button></div>' : '';
    const emptyNotice = analysis.attendeesList.length === 0 ? '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-2"><span><i class="fa-solid fa-circle-info mr-1.5 text-amber-600"></i>โครงการ <strong>' + esc(eventId) + '</strong> ยังไม่มีรายชื่อผู้ลงทะเบียนในระบบ (0 ท่าน)</span><button type="button" onclick="TWPSalesImpactEngine.refreshCurrentEvent(true)" class="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-[11px] font-bold cursor-pointer shrink-0">โหลดจาก Cloud อีกครั้ง</button></div>' : '';
    const pm = analysis.provinceMismatch;
    const mismatchBanner = pm ? '<div class="p-3 rounded-xl bg-orange-50 border-2 border-orange-300 text-orange-950 text-xs flex items-start gap-2"><i class="fa-solid fa-triangle-exclamation text-orange-600 mt-0.5 shrink-0"></i><span><strong>แจ้งเตือนรายชื่อผิดพื้นที่ (Data Mismatch Guard):</strong> โครงการนี้ระบุจังหวัด <strong>' + esc(pm.eventProvince) + '</strong> แต่โรงเรียนในรายชื่อส่วนใหญ่อยู่จังหวัด <strong>' + esc(pm.dominantProvince) + '</strong> (' + fmtNum(pm.mismatchCount) + '/' + fmtNum(pm.totalWithProv) + ' แห่ง)</span></div>' : '';
    const roiText = analysis.roiMultiple > 0 ? analysis.roiMultiple.toFixed(1) + ' เท่าของงบอบรม' : (analysis.budget > 0 ? 'ยังไม่มีคู่ค้าเดิมแมตช์' : 'ยังไม่ระบุงบอบรม');
    const q3Teachers = analysis.q3HotProspects.reduce((a, s) => a + s.attendedCount, 0);
    const attSum = getAttendanceSummary(eventId, analysis.req, analysis);
    const costPerHeadTxt = (analysis.budget > 0 && attSum.costBasisCount > 0) ? (analysis.budget / attSum.costBasisCount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00';
    const diffWarn = attSum.evalVsCheckedInDiff > 0 ? ' <span class="text-amber-700 font-bold">(แบบประเมินมากกว่ายอดเช็กชื่อ +' + fmtNum(attSum.evalVsCheckedInDiff) + ' ชุด — โปรดตรวจกลุ่ม No-Show ที่อาจลืมเช็กชื่อ)</span>' : '';
    const crossCheckBar = '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-700 flex flex-wrap items-center gap-x-3 gap-y-1"><span class="font-bold text-slate-900"><i class="fa-solid fa-scale-balanced text-indigo-600 mr-1"></i>เทียบฐานรายงานประเมิน (SSOT):</span><span>เป้าหมาย <strong>' + fmtNum(attSum.expectedTrainees) + '</strong> ท่าน</span><span>• ลงทะเบียน <strong>' + fmtNum(attSum.registeredCount) + '</strong> ท่าน</span><span>• เช็กชื่อจริง <strong>' + fmtNum(attSum.actualAttendedCount) + '</strong> ท่าน (ต้นทุน <strong>' + costPerHeadTxt + '</strong> บ./คน)</span><span>• ตอบแบบประเมิน <strong>' + fmtNum(attSum.evalCount) + '</strong> ชุด</span>' + diffWarn + '</div>';

    box.className = 'bg-white border border-indigo-200 rounded-3xl p-4 sm:p-5 shadow-sm space-y-3';
    box.innerHTML =
      '<div class="flex flex-col md:flex-row md:items-center justify-between gap-2.5 pb-3 border-b border-slate-100">' +
        '<div class="flex flex-wrap items-center gap-2"><span class="text-xs font-extrabold text-indigo-950 flex items-center gap-1.5"><i class="fa-solid fa-diagram-project text-indigo-600"></i>สรุปความสัมพันธ์ยอดขายกับโครงการ (Sales Correlation & ROI)</span>' + areaBadge + dedupBadge + autoHint + '</div>' +
        '<div class="flex flex-wrap items-center gap-2"><span class="text-[11px] text-slate-600 font-medium">' + esc(modeLabel) + '</span><button type="button" onclick="TWPSalesImpactEngine.setAttendanceMode(\'' + esc(eventId) + '\', \'' + nextMode + '\')" class="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 rounded-xl text-[11px] font-bold transition cursor-pointer"><i class="fa-solid fa-repeat mr-1"></i>' + esc(toggleBtnText) + '</button></div>' +
      '</div>' + errBanner + mismatchBanner + emptyNotice + crossCheckBar +
      '<div class="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">' +
        '<div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-blue-700">ยอดขายคู่ค้าเดิมที่เข้าร่วม (Q1)</div><div class="text-lg font-black text-blue-950 font-mono mt-0.5">' + fmtNum(analysis.partnerAttendedSales) + ' บ.</div><div class="text-[10px] text-blue-700">จับคู่ติด ' + fmtNum(analysis.q1HighLoyalty.length) + ' โรงเรียน (สัดส่วนคู่ค้า ' + analysis.partnerSharePct + '%)</div></div>' +
        '<div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-emerald-700">โอกาสขยายโรงเรียนใหม่ (Q3)</div><div class="text-lg font-black text-emerald-950 font-mono mt-0.5">' + fmtNum(analysis.q3HotProspects.length) + ' โรงเรียน</div><div class="text-[10px] text-emerald-700">ครูเข้าร่วม ' + fmtNum(q3Teachers) + ' ท่าน (ยังไม่พบประวัติซื้อ)</div></div>' +
        '<div class="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-indigo-700">เทียบเป้ายอดขายโครงการ</div><div class="text-lg font-black text-indigo-950 font-mono mt-0.5">' + fmtNum(analysis.targetSales) + ' บ.</div><div class="text-[10px] text-indigo-700">ฐานคู่ค้าเดิมครอบคลุม ' + analysis.targetCoveragePct + '% ของเป้า</div></div>' +
        '<div class="bg-amber-50/70 border border-amber-200 rounded-2xl p-3"><div class="text-[10px] font-bold text-amber-800">เทียบงบอบรม (' + fmtNum(analysis.budget) + ' บ.)</div><div class="text-lg font-black text-amber-950 font-mono mt-0.5">' + esc(roiText) + '</div><div class="text-[10px] text-amber-800">ยอดขายรวมทุกคู่ค้าในงาน ' + fmtNum(analysis.totalMatchedSales) + ' บ.</div></div>' +
      '</div>';
  }

  function getAttendanceSummary(eventId, reqObj, analysisObj) {
    const req = reqObj || ((global.AppState && Array.isArray(global.AppState.requests)) ? global.AppState.requests.find(r => r.eventId === eventId) : null) || {};
    const expectedTrainees = Number(req.expectedTrainees) || 0, evalCount = Number(req.evalCount) || 0;
    let registeredCount = 0, actualAttendedCount = 0, duplicateMergedCount = 0, needsRosterSync = false;
    if (analysisObj && Array.isArray(analysisObj.attendeesList)) {
      registeredCount = analysisObj.attendeesList.length; actualAttendedCount = analysisObj.rawCheckedIn || 0; duplicateMergedCount = analysisObj.duplicateMergedCount || 0;
    } else {
      const raw = getLocalAttendees(eventId);
      if (raw.length > 0) {
        const dedup = deduplicateAttendees(raw);
        registeredCount = dedup.list.length; actualAttendedCount = dedup.list.filter(a => a && a.checkinStatus === 'CHECKED_IN').length; duplicateMergedCount = dedup.mergedCount;
      } else if (Number(req.onsiteTotal) > 0 || Number(req.onsiteCheckedIn) > 0) {
        registeredCount = Number(req.onsiteTotal) || 0; actualAttendedCount = Number(req.onsiteCheckedIn) || 0; needsRosterSync = true;
      }
    }
    const costBasisCount = actualAttendedCount > 0 ? actualAttendedCount : (evalCount > 0 ? evalCount : (expectedTrainees || 1));
    const costBasisLabel = actualAttendedCount > 0 ? 'ผู้เช็กชื่อเข้าอบรมจริง' : (evalCount > 0 ? 'ผู้ตอบแบบประเมิน' : 'เป้าหมายผู้เข้าอบรม');
    return {
      expectedTrainees, evalCount, registeredCount, actualAttendedCount, duplicateMergedCount, needsRosterSync,
      costBasisCount, costBasisLabel, evalVsCheckedInDiff: (actualAttendedCount > 0 && evalCount > 0) ? (evalCount - actualAttendedCount) : 0
    };
  }

  function setAttendanceMode(eventId, mode) { state.modeOverrideByEvent[eventId] = mode; if (typeof global.renderSalesImpactDashboard === 'function') global.renderSalesImpactDashboard(true); }

  async function hydrateAndRefresh(eventId, forceRefresh) {
    const targetId = eventId || global.currentSalesImpactEventId || 'EVT-20261116-5111';
    const needLedger = (!state.ledgerIndex && !state.autoLedgerAttempted) || forceRefresh, needRoster = forceRefresh || !state.fetchedEventIds.has(targetId);
    if (!needLedger && !needRoster) return;
    renderCorrelationBanner(targetId, null, { loading: true });
    await Promise.all([needLedger ? ensureSalesLedgerLoaded(Boolean(forceRefresh)) : Promise.resolve(true), needRoster ? ensureEventAttendeesLoaded(targetId, Boolean(forceRefresh)) : Promise.resolve([])]);
    if (typeof global.renderSalesImpactDashboard === 'function') global.renderSalesImpactDashboard(true);
  }

  const refreshCurrentEvent = forceRefresh => hydrateAndRefresh(global.currentSalesImpactEventId || document.getElementById('salesImpactEventSelect')?.value || 'EVT-20261116-5111', forceRefresh !== false);

  global.TWPSalesImpactEngine = {
    VERSION, normalizeSchoolKey, normalizeProvince, provinceToSalesArea, deduplicateAttendees, getAttendanceSummary,
    detectProvinceMismatch, buildLedgerIndexFromRecords, parseLedgerWorkbookBuffer, ensureSalesLedgerLoaded,
    clearLedgerCache, ensureEventAttendeesLoaded, getLocalAttendees, analyzeEvent,
    renderCorrelationBanner, setAttendanceMode, hydrateAndRefresh, refreshCurrentEvent
  };
})(window);
