/**
 * TWP Sales Request Portal Engine (v1.22.97)
 * Strict Module-First & Zero-Blast-Radius Isolation (<= 500 lines):
 *  - Dedicated Team A portal authenticating against Cloud Team_Accounts (Option A)
 *  - Zero destructive operations (no DELETE), strict owner-only edit on WAITING_B / REJECTED
 *  - Idempotent CREATE_REQUEST_A (stable EVT-YYYYMMDD-XXXX per draft), 30s GAS timeout, Auto-Save Draft
 *  - Multi-User Guardrails (6.1): Startup Health Gate, beforeunload + Logout Modal, Soft Version Prompt
 *  - Live 2026 Sales Ledger lookup (data/TWP_Sales_Ledger_2026.json) + real-time Cost-to-Sales ROI
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.97';
  const GAS_ENDPOINT = 'https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec';
  const SESSION_KEY = 'twp_sales_portal_session_v1';
  const isAllowedRole = role => role.indexOf('TEAM_A') === 0 || role === 'SALE' || role === 'SALES' || role === 'ADMIN';
  const EDITABLE_STATUSES = ['WAITING_B', 'REJECTED', 'UNLOCKED_FOR_EDIT'];
  const FETCH_TIMEOUT_MS = 30000;

  const PROVINCE_AREA = {
    'กทม.': ['กรุงเทพมหานคร', 'กรุงเทพ'],
    'ภาคเหนือ': ['เชียงราย', 'เชียงใหม่', 'น่าน', 'พะเยา', 'แพร่', 'แม่ฮ่องสอน', 'ลำปาง', 'ลำพูน', 'อุตรดิตถ์', 'ตาก', 'สุโขทัย', 'พิษณุโลก', 'พิจิตร', 'กำแพงเพชร', 'เพชรบูรณ์', 'นครสวรรค์', 'อุทัยธานี'],
    'ภาคอีสาน': ['กาฬสินธุ์', 'ขอนแก่น', 'ชัยภูมิ', 'นครพนม', 'นครราชสีมา', 'บึงกาฬ', 'บุรีรัมย์', 'มหาสารคาม', 'มุกดาหาร', 'ยโสธร', 'ร้อยเอ็ด', 'เลย', 'ศรีสะเกษ', 'สกลนคร', 'สุรินทร์', 'หนองคาย', 'หนองบัวลำภู', 'อำนาจเจริญ', 'อุดรธานี', 'อุบลราชธานี'],
    'ภาคใต้': ['กระบี่', 'ชุมพร', 'ตรัง', 'นครศรีธรรมราช', 'นราธิวาส', 'ปัตตานี', 'พังงา', 'พัทลุง', 'ภูเก็ต', 'ระนอง', 'สตูล', 'สงขลา', 'สุราษฎร์ธานี', 'ยะลา']
  };

  const state = {
    user: null, scope: 'MINE', requests: [], annualPlans: [], provinces: [], schools: [],
    ledgerByKey: new Map(), editingEventId: '', pendingEventId: '', isDirty: false, isSubmitting: false, lastSyncAt: null, masterLoaded: false
  };

  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtNum = n => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const cleanDisplayName = raw => String(raw || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const normSchoolKey = raw => String(raw || '').trim().toLowerCase().replace(/["'“”‘’`()\[\]{}]/g, ' ').replace(/^(โรงเรียน|โรวเรียน|ร\.ร\.|รร\.|วิทยาลัย|สถาบัน|มหาวิทยาลัย)\s*/gi, '').replace(/\s+/g, '');

  function provinceToArea(prov) {
    const p = String(prov || '').trim().replace(/^(จังหวัด|จ\.)\s*/i, '');
    if (!p) return '';
    for (const area of Object.keys(PROVINCE_AREA)) if (PROVINCE_AREA[area].indexOf(p) !== -1) return area;
    return 'ภาคกลาง';
  }

  function generateEventId() {
    const bkk = new Date(Date.now() + 7 * 3600000);
    return 'EVT-' + bkk.toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);
  }

  function showToast(msg, type) {
    const box = $('portalToastBox');
    if (!box) return;
    const styles = { success: 'bg-emerald-700 text-white border-emerald-500', error: 'bg-rose-700 text-white border-rose-500', warning: 'bg-amber-600 text-white border-amber-400', info: 'bg-slate-800 text-white border-slate-600' };
    box.className = 'fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl border px-4 py-3 text-xs font-bold shadow-xl flex items-center justify-between gap-2 ' + (styles[type] || styles.info);
    box.innerHTML = '<span>' + esc(msg) + '</span><button type="button" onclick="this.parentElement.classList.add(\'hidden\')" class="opacity-80 hover:opacity-100 cursor-pointer"><i class="fa-solid fa-xmark"></i></button>';
    clearTimeout(box._timer);
    box._timer = setTimeout(() => box.classList.add('hidden'), 5000);
  }

  // ------------------- RESILIENT NETWORK LAYER (30s TIMEOUT) -------------------
  async function postGas(action, payload) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS) : null;
    try {
      const activeToken = global.TWPSecurityGuard ? global.TWPSecurityGuard.getSessionToken() : '';
      const resp = await fetch(GAS_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ action, sessionToken: activeToken }, payload || {})), signal: ctrl ? ctrl.signal : undefined
      });
      if (!resp.ok) throw new Error('ERR_HTTP_' + resp.status);
      const json = await resp.json();
      if (json && (json.status === 'ERROR' || json.error)) {
        const msg = json.message || json.error || 'ERR_GAS_REJECTED';
        if (msg.indexOf('ERR_AUTH_REQUIRED') !== -1 && state.user) {
          confirmLogout();
          throw new Error('เซสชันหมดอายุ (ครบ 6 ชม.) กรุณาเข้าสู่ระบบใหม่อีกครั้ง (ฉบับร่างยังถูกเก็บไว้ปลอดภัย)');
        }
        throw new Error(msg);
      }
      return json;
    } catch (err) {
      if (err && err.name === 'AbortError') throw new Error('ERR_TIMEOUT: การเชื่อมต่อ Cloud เกิน 30 วินาที กรุณาลองใหม่อีกครั้ง');
      throw err;
    } finally { if (timer) clearTimeout(timer); }
  }

  // ------------------- HEALTH GATE & VERSION SOFT CHECK -------------------
  async function runHealthCheck() {
    const badge = $('healthStatusBadge');
    if (!badge) return;
    try {
      const res = await postGas('PING', {});
      if (!(res && (res.status === 'SUCCESS' || res.ok || res.version))) throw new Error('ERR_PING');
      badge.className = 'inline-flex items-center gap-1.5 text-[11px] bg-emerald-500/20 border border-emerald-300/50 text-emerald-100 px-2.5 py-1 rounded-full font-semibold';
      badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400"></span>พร้อมทำงาน';
    } catch (_err) {
      badge.className = 'inline-flex items-center gap-1.5 text-[11px] bg-rose-500/25 border border-rose-300/60 text-rose-100 px-2.5 py-1 rounded-full font-semibold';
      badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation text-amber-300"></i>ออฟไลน์/ขัดข้อง';
    }
  }

  async function checkLatestVersion() {
    try {
      const r = await fetch('version.json?ts=' + Date.now(), { cache: 'no-store' });
      const data = r.ok ? await r.json() : null;
      const latest = data && data.appVersion ? String(data.appVersion).trim().replace(/^v/i, '') : '';
      const isNewer = global.TWPSecurityGuard && typeof global.TWPSecurityGuard.isRemoteVersionNewer === 'function'
        ? global.TWPSecurityGuard.isRemoteVersionNewer(latest, VERSION)
        : false;
      if (latest && isNewer) {
        if ($('latestVersionSpan')) $('latestVersionSpan').innerText = 'v' + latest + (data.releaseDate ? ' (' + data.releaseDate + ')' : '');
        if ($('versionUpdateBar')) $('versionUpdateBar').classList.remove('hidden');
      }
    } catch (err) { console.warn('[SalesPortal] version check skipped:', err && err.message); }
  }

  // ------------------- MASTER DATA & 2026 LEDGER -------------------
  async function loadMasterData() {
    if (state.masterLoaded) return;
    const [provRes, schRes, ledRes] = await Promise.all([
      fetch('data/provinces_master.json').then(r => r.ok ? r.json() : []).catch(() => []),
      fetch('data/schools_master.json').then(r => r.ok ? r.json() : []).catch(() => []),
      fetch('data/TWP_Sales_Ledger_2026.json?v=' + VERSION).then(r => r.ok ? r.json() : null).catch(() => null)
    ]);
    state.provinces = Array.isArray(provRes) ? provRes : [];
    state.schools = Array.isArray(schRes) ? schRes : [];
    state.ledgerByKey = new Map();
    if (ledRes && Array.isArray(ledRes.records)) {
      ledRes.records.forEach(rec => {
        const k = normSchoolKey(rec.n);
        if (!k) return;
        if (!state.ledgerByKey.has(k)) state.ledgerByKey.set(k, []);
        state.ledgerByKey.get(k).push(rec);
      });
    }
    const sel = $('srProvince');
    if (sel) {
      const names = state.provinces.map(p => typeof p === 'string' ? p : (p.name_th || p.province || p.name || '')).filter(Boolean).sort((a, b) => a.localeCompare(b, 'th'));
      sel.innerHTML = '<option value="">-- เลือกจังหวัด --</option>' + names.map(n => '<option value="' + esc(n) + '">' + esc(n) + '</option>').join('');
    }
    state.masterLoaded = true;
  }

  function onProvinceChange(prov) {
    const dl = $('srSchoolsDatalist');
    if (dl) {
      const pClean = String(prov || '').trim();
      const matched = state.schools.filter(s => !pClean || String(s.province || '').trim() === pClean).slice(0, 400);
      dl.innerHTML = matched.map(s => '<option value="' + esc(s.schoolName || s.name || '') + '"></option>').join('');
    }
    onSchoolInput(($('srSchoolName') && $('srSchoolName').value) || '');
    markDirty();
  }

  function onSchoolInput(val) {
    const badge = $('srSchoolSalesBadge'), schoolIdEl = $('srSchoolId'), raw = String(val || '').trim();
    if (schoolIdEl) {
      const found = state.schools.find(s => String(s.schoolName || s.name || '').trim() === raw);
      schoolIdEl.value = found ? (found.schoolId || found.id || '') : '';
    }
    if (!badge) return;
    const key = normSchoolKey(raw);
    if (!key || key.length < 3) { badge.classList.add('hidden'); return; }
    const area = provinceToArea(($('srProvince') && $('srProvince').value) || '');
    const cands = state.ledgerByKey.get(key) || [];
    const hit = cands.find(c => !area || c.a === area) || (cands.length === 1 ? cands[0] : null);
    badge.classList.remove('hidden');
    if (hit) {
      badge.className = 'p-3 rounded-xl text-xs border bg-emerald-50 border-emerald-200 text-emerald-900 flex flex-wrap items-center justify-between gap-2';
      badge.innerHTML = '<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i><strong>คู่ค้าเดิม ปี ' + esc(hit.y || '2026') + ':</strong> รหัส ' + esc(hit.c) + ' • ' + esc(hit.n) + ' (' + esc(hit.a) + ')</span><span class="font-bold">ยอดซื้อสะสม ' + fmtNum(hit.m) + ' บ.</span>';
    } else {
      badge.className = 'p-3 rounded-xl text-xs border bg-blue-50 border-blue-200 text-blue-900';
      badge.innerHTML = '<i class="fa-solid fa-sparkles text-blue-600 mr-1.5"></i><strong>โรงเรียนใหม่:</strong> ยังไม่พบประวัติซื้อในปี 2026 ในฐานข้อมูลกลาง — เหมาะสำหรับวางแผนขยายฐานลูกค้าใหม่';
    }
  }

  // ------------------- AUTHENTICATION (OPTION A: TEAM_ACCOUNTS) -------------------
  async function handleLogin(ev) {
    ev.preventDefault();
    const uIn = $('loginUsername'), pIn = $('loginPassword'), errBox = $('loginErrorBox'), btn = $('btnLoginSubmit');
    const username = String(uIn ? uIn.value : '').trim().toLowerCase(), password = String(pIn ? pIn.value : '').trim();
    if (!username || !password) return;
    if (errBox) errBox.classList.add('hidden');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>กำลังตรวจสอบบัญชี...</span>'; }
    try {
      let matched = null;
      try {
        const authRes = await postGas('VERIFY_USER_LOGIN', { username, password });
        if (authRes && authRes.data && authRes.data.sessionToken && global.TWPSecurityGuard) {
          global.TWPSecurityGuard.setSessionToken(authRes.data.sessionToken);
        }
        if (authRes && authRes.data && authRes.data.user) matched = authRes.data.user;
      } catch (verifyErr) {
        const msg = String((verifyErr && verifyErr.message) || verifyErr || '');
        if (msg.indexOf('ไม่พบ Action ที่ระบุ') === -1) throw verifyErr;
        // Graceful fallback only during transition window before GAS v1.22.97 deploy
        const res = await postGas('GET_TEAM_ACCOUNTS', {});
        const list = Array.isArray(res && res.data && res.data.accounts) ? res.data.accounts : (Array.isArray(res && res.accounts) ? res.accounts : (Array.isArray(res && res.data) ? res.data : []));
        matched = list.find(a => String(a.username || '').trim().toLowerCase() === username && String(a.password || '').trim() === password);
      }
      if (!matched) throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบกับ Admin');
      const role = String(matched.teamRole || '').trim().toUpperCase();
      if (!isAllowedRole(role)) throw new Error('บัญชีนี้เป็นสิทธิ์ "' + role + '" — พอร์ทัลนี้สงวนสิทธิ์เฉพาะฝ่ายขาย (Team A) และ Admin เท่านั้น');
      const sessionUser = { userId: matched.userId, username: matched.username, fullName: matched.fullName || matched.username, saleDisplayName: cleanDisplayName(matched.fullName || matched.username), teamRole: role, assignedZone: matched.assignedZone || 'ALL' };
      state.user = sessionUser;
      try { localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser)); } catch (err) { console.warn('[SalesPortal] session save skipped:', err && err.message); }
      if (pIn) pIn.value = '';
      await enterWorkspace();
      showToast('ยินดีต้อนรับคุณ ' + sessionUser.saleDisplayName, 'success');
    } catch (err) {
      if (errBox) { errBox.innerText = err && err.message ? err.message : 'เข้าสู่ระบบไม่สำเร็จ'; errBox.classList.remove('hidden'); }
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i><span>เข้าสู่พอร์ทัลฝ่ายขาย</span>'; }
    }
  }

  async function enterWorkspace() {
    $('salesLoginSection').classList.add('hidden');
    $('salesWorkspaceSection').classList.remove('hidden');
    $('btnHeaderLogout').classList.remove('hidden');
    $('lblLoggedInName').innerText = state.user.fullName;
    const isLead = state.user.teamRole === 'TEAM_A_LEAD' || state.user.teamRole === 'ADMIN';
    $('lblLoggedInRoleBadge').innerText = isLead ? 'หัวหน้าทีมขาย / Admin' : 'พนักงานขาย (Team A)';
    $('leadScopeToggleWrap').classList.toggle('hidden', !isLead);
    $('srSaleName').value = state.user.saleDisplayName;
    await loadMasterData();
    restoreDraft();
    await pullLatestData(false);
  }

  // ------------------- DATA PULL & OWNER-FILTERED TABLE -------------------
  function isOwnRequest(req) {
    if (!state.user || !req) return false;
    const myName = cleanDisplayName(state.user.fullName).toLowerCase(), myUser = String(state.user.username || '').trim().toLowerCase();
    const rSale = cleanDisplayName(req.saleName).toLowerCase(), rCreated = cleanDisplayName(req.createdBy || req.operatorName).toLowerCase();
    return Boolean((myName && (rSale === myName || rCreated === myName || rSale.indexOf(myName) !== -1)) || (myUser && rCreated === myUser));
  }

  async function pullLatestData(userTriggered) {
    if (userTriggered && state.isDirty && !confirm('ท่านมีข้อมูลที่กำลังกรอกค้างไว้ (ระบบบันทึกฉบับร่างไว้แล้ว) ต้องการดึงสถานะคำขอล่าสุดจาก Cloud ใช่หรือไม่?')) return;
    const btn = $('btnPullLatest');
    if (btn) btn.disabled = true;
    try {
      const res = await postGas('GET_INITIAL_DATA', {});
      const data = (res && res.data) || res || {};
      state.requests = Array.isArray(data.requests) ? data.requests : [];
      state.annualPlans = Array.isArray(data.annualPlans) ? data.annualPlans : [];
      state.lastSyncAt = new Date();
      $('lblLastSyncTime').innerText = 'ซิงค์ล่าสุดเมื่อ ' + state.lastSyncAt.toLocaleTimeString('th-TH') + ' น. (Cloud Ready)';
      populateAnnualPlans();
      renderMyRequestsTable();
      if (userTriggered) showToast('ดึงข้อมูลล่าสุดจากระบบกลางเรียบร้อยแล้ว', 'success');
    } catch (err) {
      $('lblLastSyncTime').innerText = 'ซิงค์ข้อมูลไม่สำเร็จ: ' + (err && err.message ? err.message : 'offline');
      showToast('ดึงข้อมูลไม่สำเร็จ: ' + (err && err.message ? err.message : 'กรุณาลองใหม่'), 'error');
    } finally { if (btn) btn.disabled = false; }
  }

  function populateAnnualPlans() {
    const sel = $('srAnnualPlanSelect');
    if (!sel) return;
    const curVal = sel.value;
    const opts = state.annualPlans.map(p => '<option value="' + esc(p.planId || p.id || '') + '">' + esc((p.planId || '') + ' - ' + (p.projectName || p.courseTopic || p.title || 'โครงการประจำปี')) + '</option>').join('');
    sel.innerHTML = '<option value="">-- เลือกโครงการอนุมัติหลักการ (หรือกรอกรายละเอียดเองด้านล่าง) --</option><option value="OUT_OF_PLAN">⚡ ไม่อยู่ในโครงการอนุมัติหลักการประจำปี (ขอจัดนอกแผน / กรณีพิเศษ)</option>' + opts;
    if (curVal) sel.value = curVal;
  }

  function setScope(scope) {
    state.scope = scope;
    const bM = $('btnScopeMine'), bA = $('btnScopeAll');
    if (bM && bA) {
      bM.className = scope === 'MINE' ? 'px-3 py-1.5 rounded-lg font-bold bg-white text-[#08539E] shadow-2xs cursor-pointer' : 'px-3 py-1.5 rounded-lg font-bold text-slate-600 cursor-pointer';
      bA.className = scope === 'ALL' ? 'px-3 py-1.5 rounded-lg font-bold bg-white text-[#08539E] shadow-2xs cursor-pointer' : 'px-3 py-1.5 rounded-lg font-bold text-slate-600 cursor-pointer';
    }
    renderMyRequestsTable();
  }

  function renderMyRequestsTable() {
    const tbody = $('myRequestsTableBody');
    if (!tbody) return;
    const isLead = state.user && (state.user.teamRole === 'TEAM_A_LEAD' || state.user.teamRole === 'ADMIN');
    const list = (isLead && state.scope === 'ALL') ? state.requests : state.requests.filter(isOwnRequest);
    $('cntMyAll').innerText = fmtNum(list.length);
    $('cntMyWaitB').innerText = fmtNum(list.filter(r => r.status === 'WAITING_B').length);
    $('cntMyWaitExec').innerText = fmtNum(list.filter(r => r.status === 'WAITING_EXEC').length);
    $('cntMyApproved').innerText = fmtNum(list.filter(r => r.status === 'APPROVED' || r.status === 'COMPLETED').length);
    if (list.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" class="p-8 text-center text-slate-400">ยังไม่มีรายการคำขอจัดอบรมในบัญชีของท่าน — สามารถกรอกแบบฟอร์มด้านล่างเพื่อส่งคำขอแรกได้เลยครับ</td></tr>';
      return;
    }
    const badgeMap = {
      WAITING_B: 'bg-amber-50 text-amber-800 border-amber-200|รอทีม B ตรวจสอบ',
      WAITING_EXEC: 'bg-indigo-50 text-indigo-800 border-indigo-200|รอผู้บริหารอนุมัติ',
      APPROVED: 'bg-emerald-50 text-emerald-800 border-emerald-200|อนุมัติงบแล้ว',
      COMPLETED: 'bg-blue-50 text-blue-800 border-blue-200|จัดอบรมเสร็จสิ้น',
      REJECTED: 'bg-rose-50 text-rose-800 border-rose-200|ส่งกลับแก้ไข',
      UNLOCKED_FOR_EDIT: 'bg-emerald-100 text-emerald-900 border-emerald-300|ปลดล็อกให้แก้ไข'
    };
    tbody.innerHTML = list.map(r => {
      const st = String(r.status || 'WAITING_B'), pair = (badgeMap[st] || 'bg-slate-100 text-slate-700 border-slate-200|' + st).split('|');
      const canEdit = isOwnRequest(r) && EDITABLE_STATUSES.indexOf(st) !== -1;
      const editBtn = canEdit
        ? '<button type="button" onclick="TWPSalesRequestPortal.startEdit(\'' + esc(r.eventId) + '\')" class="px-2.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg text-[11px] font-bold cursor-pointer"><i class="fa-solid fa-pen mr-1"></i>แก้ไข</button>'
        : '<span class="text-[10px] text-slate-400"><i class="fa-solid fa-lock mr-1"></i>ล็อกแล้ว</span>';
      return '<tr class="hover:bg-slate-50/70 transition"><td class="p-3 font-mono font-bold text-[#08539E] whitespace-nowrap">' + esc(r.eventId) + '</td><td class="p-3"><div class="font-bold text-slate-900">' + esc(r.schoolName || '-') + '</div><div class="text-[11px] text-slate-500">' + esc(r.province || '-') + ' • ' + esc(r.saleName || '-') + '</div></td><td class="p-3 text-slate-700">' + esc(r.courseTopic || r.customTopic || '-') + '</td><td class="p-3 text-center whitespace-nowrap">' + esc(r.eventDate || '-') + '</td><td class="p-3 text-right whitespace-nowrap"><div class="font-bold text-slate-900">' + fmtNum(r.estBudget) + ' บ.</div><div class="text-[10px] text-slate-500">เป้า ' + fmtNum(r.targetSales) + ' บ.</div></td><td class="p-3 text-center whitespace-nowrap"><span class="inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold ' + pair[0] + '">' + esc(pair[1]) + '</span></td><td class="p-3 text-center whitespace-nowrap">' + editBtn + '</td></tr>';
    }).join('');
  }

  // ------------------- FORM CONTROLS, DRAFT AUTO-SAVE & ROI -------------------
  function onAnnualPlanChange(val) {
    const isOut = val === 'OUT_OF_PLAN';
    $('srOutOfPlanWrap').classList.toggle('hidden', !isOut);
    $('srOutOfPlanReason').required = isOut;
    if (val && !isOut) {
      const p = state.annualPlans.find(x => String(x.planId || x.id || '') === val);
      if (p) {
        if (p.courseTopic || p.projectName) $('srCourseTopic').value = p.courseTopic || p.projectName;
        if (p.estBudget) $('srEstBudget').value = p.estBudget;
        if (p.targetSales) $('srTargetSales').value = p.targetSales;
        updateRoi();
      }
    }
    markDirty();
  }

  function toggleSupportFields() {
    $('srRoomWrap').classList.toggle('hidden', !$('srNeedAccom').checked);
    $('srTransWrap').classList.toggle('hidden', !$('srNeedTrans').checked);
    $('srOtherWrap').classList.toggle('hidden', !$('srNeedOther').checked);
    markDirty();
  }

  function updateRoi() {
    const b = Number($('srEstBudget').value) || 0, s = Number($('srTargetSales').value) || 0, badge = $('srRoiBadge');
    if (!badge) return;
    if (b <= 0 || s <= 0) { badge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700'; badge.innerText = 'ยังไม่ระบุตัวเลข'; return; }
    const pct = (b / s) * 100;
    if (pct <= 8) { badge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300'; badge.innerText = pct.toFixed(1) + '% (ดีเยี่ยม)'; }
    else if (pct <= 15) { badge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-300'; badge.innerText = pct.toFixed(1) + '% (ตามเกณฑ์)'; }
    else { badge.className = 'text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-300'; badge.innerText = pct.toFixed(1) + '% (เกินเกณฑ์ 15%)'; }
  }

  const draftKey = () => 'twp_sales_portal_draft_' + (state.user ? state.user.username : 'anon');

  function collectFormData() {
    const planVal = $('srAnnualPlanSelect').value;
    return {
      annualPlanId: (planVal && planVal !== 'OUT_OF_PLAN') ? planVal : '', isOutOfPlan: planVal === 'OUT_OF_PLAN' ? 'YES' : 'NO',
      outOfPlanReason: $('srOutOfPlanReason').value.trim(), province: $('srProvince').value.trim(),
      saleName: state.user ? state.user.saleDisplayName : $('srSaleName').value.trim(),
      operatorName: state.user ? state.user.fullName : $('srSaleName').value.trim(),
      schoolId: $('srSchoolId').value.trim(), schoolName: $('srSchoolName').value.trim(),
      activityType: $('srActivityType').value.trim(), courseTopic: $('srCourseTopic').value.trim(), customTopic: $('srCourseTopic').value.trim(),
      eventDate: $('srEventDate').value.trim(), expectedTrainees: Number($('srExpectedTrainees').value) || 50,
      speakerType: $('srSpeakerType').value.trim(), venueType: $('srVenueType').value.trim(), objective: $('srObjective').value.trim(),
      needAccommodation: $('srNeedAccom').checked, roomCount: $('srNeedAccom').checked ? (Number($('srRoomCount').value) || 1) : 0,
      needTransportation: $('srNeedTrans').checked, transportDetails: $('srNeedTrans').checked ? $('srTransDetails').value.trim() : '',
      needCatering: $('srNeedCatering').checked ? 'YES' : 'NO', needProductMedia: $('srNeedMedia').checked ? 'YES' : 'NO',
      otherSupportDetails: $('srNeedOther').checked ? $('srOtherDetails').value.trim() : '',
      estBudget: Number($('srEstBudget').value) || 0, targetSales: Number($('srTargetSales').value) || 0
    };
  }

  function markDirty() {
    if (!state.user) return;
    state.isDirty = true;
    const pill = $('draftStatusPill');
    if (pill) { pill.className = 'text-[11px] bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-bold'; pill.innerText = 'บันทึกฉบับร่างแล้ว (ยังไม่ส่ง)'; }
    if (global.TWPSyncReminder) global.TWPSyncReminder.setDirtyState(true, 1, () => { const f = $('salesRequestForm'); if (f) f.requestSubmit(); });
    try { localStorage.setItem(draftKey(), JSON.stringify({ data: collectFormData(), pendingEventId: state.pendingEventId, editingEventId: state.editingEventId })); } catch (err) { console.warn('[SalesPortal] draft save skipped:', err && err.message); }
  }

  function restoreDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey()) || 'null');
      if (!saved || !saved.data) return;
      fillForm(saved.data);
      state.pendingEventId = saved.pendingEventId || '';
      if (saved.editingEventId) { state.editingEventId = saved.editingEventId; $('editModeBanner').classList.remove('hidden'); $('editingEventIdLbl').innerText = saved.editingEventId; }
      $('draftStatusPill').innerText = 'กู้คืนฉบับร่างล่าสุดแล้ว';
    } catch (err) { console.warn('[SalesPortal] version check skipped:', err && err.message); }
  }

  function fillForm(d) {
    $('srAnnualPlanSelect').value = d.isOutOfPlan === 'YES' ? 'OUT_OF_PLAN' : (d.annualPlanId || '');
    $('srOutOfPlanWrap').classList.toggle('hidden', d.isOutOfPlan !== 'YES');
    $('srOutOfPlanReason').value = d.outOfPlanReason || '';
    $('srProvince').value = d.province || ''; onProvinceChange(d.province || '');
    $('srSchoolId').value = d.schoolId || ''; $('srSchoolName').value = d.schoolName || ''; onSchoolInput(d.schoolName || '');
    $('srActivityType').value = d.activityType || ''; $('srCourseTopic').value = d.courseTopic || d.customTopic || '';
    $('srEventDate').value = d.eventDate || ''; $('srExpectedTrainees').value = d.expectedTrainees || 50;
    $('srSpeakerType').value = d.speakerType || ''; $('srVenueType').value = d.venueType || ''; $('srObjective').value = d.objective || '';
    $('srNeedAccom').checked = d.needAccommodation === true || d.needAccommodation === 'YES'; $('srRoomCount').value = d.roomCount || 1;
    $('srNeedTrans').checked = d.needTransportation === true || d.needTransportation === 'YES'; $('srTransDetails').value = d.transportDetails || '';
    $('srNeedCatering').checked = d.needCatering === 'YES'; $('srNeedMedia').checked = d.needProductMedia === 'YES';
    $('srNeedOther').checked = Boolean(d.otherSupportDetails); $('srOtherDetails').value = d.otherSupportDetails || '';
    toggleSupportFields(); $('srEstBudget').value = d.estBudget || ''; $('srTargetSales').value = d.targetSales || ''; updateRoi();
  }

  function startEdit(eventId) {
    const req = state.requests.find(r => r.eventId === eventId);
    if (!req || !isOwnRequest(req) || EDITABLE_STATUSES.indexOf(String(req.status || '')) === -1) {
      showToast('ไม่สามารถแก้ไขคำขอนี้ได้ (สิทธิ์เฉพาะเจ้าของและสถานะรอทีม B เท่านั้น)', 'warning'); return;
    }
    state.editingEventId = eventId; state.pendingEventId = eventId;
    fillForm(req); $('editModeBanner').classList.remove('hidden'); $('editingEventIdLbl').innerText = eventId; scrollToForm();
  }

  function resetForm(askConfirm) {
    if (askConfirm && state.isDirty && !confirm('ยืนยันล้างข้อมูลที่กรอกค้างไว้ในแบบฟอร์ม?')) return;
    $('salesRequestForm').reset();
    if (state.user) $('srSaleName').value = state.user.saleDisplayName;
    state.editingEventId = ''; state.pendingEventId = ''; state.isDirty = false;
    $('editModeBanner').classList.add('hidden'); $('srOutOfPlanWrap').classList.add('hidden'); $('srSchoolSalesBadge').classList.add('hidden');
    toggleSupportFields(); updateRoi();
    $('draftStatusPill').className = 'text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-medium';
    $('draftStatusPill').innerText = 'พร้อมกรอกข้อมูล';
    if (global.TWPSyncReminder) global.TWPSyncReminder.setDirtyState(false, 0);
    try { localStorage.removeItem(draftKey()); } catch (err) { console.warn('[SalesPortal] draft clear skipped:', err && err.message); }
  }

  // ------------------- IDEMPOTENT SUBMIT (CREATE_REQUEST_A) -------------------
  async function handleSubmitRequest(ev) {
    ev.preventDefault();
    if (state.isSubmitting || !state.user) return;
    const payload = collectFormData();
    if (!payload.province || !payload.schoolName || !payload.courseTopic || !payload.eventDate) { showToast('กรุณากรอกข้อมูลที่มีเครื่องหมาย * ให้ครบถ้วน', 'warning'); return; }
    if (!state.pendingEventId) state.pendingEventId = state.editingEventId || generateEventId();
    payload.eventId = state.pendingEventId;
    state.isSubmitting = true;
    const btn = $('btnSubmitRequest');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>กำลังบันทึกเข้าคิว Google Sheets...</span>'; }
    try {
      const res = await postGas('CREATE_REQUEST_A', payload);
      const savedId = (res && (res.eventId || (res.data && res.data.eventId))) || payload.eventId;
      resetForm(false);
      showToast('ส่งคำขอจัดอบรมรหัส ' + savedId + ' ให้ฝ่ายวิชาการ (ทีม B) เรียบร้อยแล้ว!', 'success');
      await pullLatestData(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const errMsg = err && err.message ? err.message : 'กรุณาลองกดส่งใหม่อีกครั้ง (รหัสเดิมกันซ้ำแล้ว)';
      showToast('บันทึกไม่สำเร็จ: ' + errMsg, 'error');
      if (global.TWPSyncReminder) global.TWPSyncReminder.showSyncReminder('ส่งคำขอไม่สำเร็จ (' + errMsg + ') — ฉบับร่างถูกสำรองไว้ในเครื่องชั่วคราว กรุณากดซิงค์ใหม่อีกครั้ง');
    } finally {
      state.isSubmitting = false;
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i><span>ส่งคำขอให้ฝ่ายวิชาการ (ทีม B)</span>'; }
    }
  }

  const closeLogoutModal = () => $('logoutConfirmModal').classList.add('hidden');
  const scrollToForm = () => { const el = $('salesRequestFormCard'); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
  function requestLogout() {
    $('logoutModalMsg').innerText = state.isDirty ? 'ท่านมีข้อมูลที่กำลังกรอกค้างไว้ (ฉบับร่างถูกเก็บไว้ในเครื่องแล้ว) ต้องการออกจากระบบใช่หรือไม่?' : 'ยืนยันการออกจากระบบพอร์ทัลฝ่ายขายใช่หรือไม่?';
    $('logoutConfirmModal').classList.remove('hidden');
  }
  function confirmLogout() {
    closeLogoutModal();
    if (global.TWPSecurityGuard && global.TWPSecurityGuard.getSessionToken()) {
      postGas('LOGOUT_SESSION', {}).catch(err => console.warn('[SalesPortal] logout revoke skipped:', err && err.message));
      global.TWPSecurityGuard.clearSessionToken();
    }
    state.user = null; state.isDirty = false;
    try { localStorage.removeItem(SESSION_KEY); } catch (err) { console.warn('[SalesPortal] session clear skipped:', err && err.message); }
    $('salesWorkspaceSection').classList.add('hidden'); $('btnHeaderLogout').classList.add('hidden'); $('salesLoginSection').classList.remove('hidden');
    showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
  }

  function init() {
    runHealthCheck(); checkLatestVersion();
    const form = $('salesRequestForm');
    if (form) form.addEventListener('input', markDirty);
    global.addEventListener('beforeunload', e => { if (state.isDirty) { e.preventDefault(); e.returnValue = ''; } });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkLatestVersion(); });
    try { const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); if (s && s.username) { state.user = s; enterWorkspace(); } } catch (err) { console.warn('[SalesPortal] session restore skipped:', err && err.message); }
  }

  global.TWPSalesRequestPortal = {
    VERSION, handleLogin, pullLatestData, setScope, onAnnualPlanChange, onProvinceChange, onSchoolInput,
    toggleSupportFields, updateRoi, startEdit, cancelEdit: () => resetForm(false), resetForm, handleSubmitRequest,
    requestLogout, closeLogoutModal, confirmLogout, scrollToForm, collectFormData, isOwnRequest
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
