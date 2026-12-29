/**
 * TWP Sales Intake & Shared Calendar Module (v1.22.96)
 * Isolated Module (<= 450 lines): Unified "พนักงานขายขอจัดอบรม" + 5 Checkbox Types (no duplicate dropdown)
 *  - Hooks TWPSalesIntakeModals for: Date Conflict Popup, Full Report Preview Popup (A4), & Role-Based Action Stepper Card
 *  - TEAM_A_MEMBER: sees ONLY own requests + shared calendar (WAITING_B/WAITING_EXEC/APPROVED/COMPLETED)
 *  - TEAM_A_LEAD (ผจก.ธุรการขาย) & ADMIN: screens WAITING_A_LEAD queue -> APPROVE_TO_B / RETURN_TO_SALE / REJECT
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.96';
  const TRAINING_TYPES = ['อบรมใหญ่', 'อบรมย่อย', 'อบรมที่โรงเรียน', 'อบรมนักเรียน', 'อบรมอื่นๆ'];
  const TH_MONTHS = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
  const TH_DOW = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];

  const bkkInit = new Date(Date.now() + 7 * 3600000);
  const uiState = {
    mounted: false, calYear: bkkInit.getUTCFullYear(), calMonth: bkkInit.getUTCMonth(),
    selectedCalDate: '', editingEventId: '', pendingEventId: '', isSubmitting: false,
    ledgerMap: null, provincesFallback: []
  };

  const $ = id => document.getElementById(id);
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtNum = n => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const cleanName = s => String(s || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const normSchool = s => String(s || '').trim().toLowerCase().replace(/["'“”‘’`()\[\]{}]/g, ' ').replace(/^(โรงเรียน|โรวเรียน|ร\.ร\.|รร\.|วิทยาลัย|สถาบัน|มหาวิทยาลัย)\s*/gi, '').replace(/\s+/g, '');
  const normDateCe = raw => (global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.normalizeDateIsoCe(raw) : String(raw || '').slice(0, 10));
  const fmtThaiBE = raw => (global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.formatThaiDateBE(raw) : String(raw || '-'));
  const getUser = () => (global.AppState && global.AppState.currentUser) || {};
  const getRole = () => String(getUser().teamRole || '').toUpperCase();
  const isSalesMember = () => getRole() === 'TEAM_A_MEMBER';
  const isLeadOrAdmin = () => getRole() === 'TEAM_A_LEAD' || getRole() === 'ADMIN';
  const draftKey = () => 'twp_sales_intake_draft_v1_' + String(getUser().username || 'anon').toLowerCase();

  function statusBadge(st) {
    const s = String(st || '').toUpperCase();
    const map = {
      WAITING_A_LEAD: ['bg-amber-100 text-amber-900 border-amber-300', 'รอ ผจก.ธุรการขาย พิจารณา'],
      RETURNED_TO_SALE: ['bg-orange-100 text-orange-900 border-orange-300', 'ส่งกลับแก้ไข'],
      REJECTED_BY_A_LEAD: ['bg-rose-100 text-rose-800 border-rose-200', 'ไม่ผ่านการพิจารณา'],
      WAITING_B: ['bg-purple-100 text-purple-900 border-purple-200', 'เข้าคิวทีม B วิชาการ'],
      WAITING_EXEC: ['bg-indigo-100 text-indigo-900 border-indigo-200', 'รอผู้บริหารอนุมัติ'],
      APPROVED: ['bg-emerald-100 text-emerald-900 border-emerald-200', 'อนุมัติจัดงานแล้ว'],
      COMPLETED: ['bg-sky-100 text-sky-900 border-sky-200', 'จัดอบรมเสร็จสิ้น'],
      REJECTED: ['bg-rose-100 text-rose-800 border-rose-200', 'ไม่อนุมัติ / ส่งกลับ']
    };
    const [cls, lbl] = map[s] || ['bg-slate-100 text-slate-700 border-slate-200', s || '-'];
    return '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ' + cls + '">' + esc(lbl) + '</span>';
  }

  function getSchedules() {
    const app = global.AppState || {};
    if (Array.isArray(app.calendarSchedules) && app.calendarSchedules.length) {
      return app.calendarSchedules.map(s => Object.assign({}, s, { eventDate: normDateCe(s.eventDate) }));
    }
    const valid = { WAITING_B: 1, WAITING_EXEC: 1, APPROVED: 1, COMPLETED: 1 };
    return (app.requests || []).filter(r => r && r.eventDate && valid[String(r.status || '').toUpperCase()]).map(r => ({
      eventId: r.eventId || '', eventDate: normDateCe(r.eventDate), province: r.province || '',
      schoolName: r.schoolName || '', venueType: r.venueType || '',
      location: [r.schoolName, r.venueType, r.province ? ('จ.' + r.province) : ''].filter(Boolean).join(' • '),
      requesterName: cleanName(r.saleName || r.createdBy || 'ฝ่ายขาย'),
      courseTopic: String(r.courseTopic || r.customTopic || r.activityType || 'กิจกรรมอบรม'),
      activityType: r.activityType || '', trainingTypes: (r.salesIntakeMeta && r.salesIntakeMeta.trainingTypes) || [],
      status: r.status || '', topicSummary: String(r.courseTopic || r.customTopic || r.activityType || 'กิจกรรมอบรม').slice(0, 120)
    }));
  }

  function isOwnedByCurrentUser(req) {
    const u = getUser(), uName = String(u.username || '').trim().toLowerCase(), uFull = cleanName(u.fullName || '').toLowerCase();
    const meta = (req && (req.salesIntakeMeta || (req.operationChecklist && req.operationChecklist.salesIntakeMeta))) || {};
    if (uName && meta.submittedByUsername && String(meta.submittedByUsername).toLowerCase() === uName) return true;
    const sClean = cleanName(req && req.saleName).toLowerCase(), cClean = cleanName(req && req.createdBy).toLowerCase();
    return Boolean(uFull && (sClean === uFull || cClean === uFull || (uFull.length >= 4 && sClean.indexOf(uFull) !== -1)));
  }

  async function ensureAuxiliaryData() {
    if (!uiState.ledgerMap) {
      uiState.ledgerMap = new Map();
      try {
        const res = await fetch('data/TWP_Sales_Ledger_2026.json?v=1.22.96');
        const json = res.ok ? await res.json() : null;
        if (json && Array.isArray(json.records)) {
          json.records.forEach(rec => {
            const k = normSchool(rec.n);
            if (!k) return;
            if (!uiState.ledgerMap.has(k)) uiState.ledgerMap.set(k, []);
            uiState.ledgerMap.get(k).push(rec);
          });
        }
      } catch (err) { console.warn('[SalesIntake] ledger load skipped:', err && err.message); }
    }
    const provs = (global.AppState && global.AppState.masterData && global.AppState.masterData.provinces) || [];
    if (!provs.length && !uiState.provincesFallback.length) {
      try {
        const pr = await fetch('data/provinces_master.json');
        const pj = pr.ok ? await pr.json() : [];
        uiState.provincesFallback = (Array.isArray(pj) ? pj : []).map(p => typeof p === 'string' ? p : (p.name_th || p.province || p.name || '')).filter(Boolean).sort((a, b) => a.localeCompare(b, 'th'));
      } catch (err) { console.warn('[SalesIntake] provinces fallback skipped:', err && err.message); }
    }
  }

  function getProvincesList() {
    const provs = (global.AppState && global.AppState.masterData && global.AppState.masterData.provinces) || [];
    return provs.length ? provs : uiState.provincesFallback;
  }

  function renderShell() {
    const root = $('view-salesIntake');
    if (!root) return;
    const u = getUser();
    const typeChecks = TRAINING_TYPES.map((t, i) => '<label class="min-h-[44px] flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-[#08539E] cursor-pointer text-xs font-bold text-slate-800"><input type="checkbox" name="siTypeCheck" value="' + esc(t) + '" id="siTypeChk_' + i + '" onchange="TWPSalesIntake.onTypeCheckChange()" class="w-4 h-4 accent-[#08539E]"><span>' + esc(t) + '</span></label>').join('');
    root.innerHTML = [
      '<div class="max-w-6xl mx-auto space-y-5 pb-10">',
      '  <div class="bg-gradient-to-r from-[#08539E] to-blue-800 text-white rounded-3xl p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-3">',
      '    <div><div class="text-[11px] font-bold uppercase tracking-wider text-blue-200">ระบบงานอบรม • บริษัท พีดูเอ็ด จำกัด (' + MODULE_VERSION + ')</div>',
      '    <h2 class="text-lg sm:text-xl font-black mt-0.5"><i class="fa-solid fa-file-signature mr-2 text-amber-300"></i>พนักงานขายขอจัดอบรม &amp; ปฏิทินคิวงานกลาง</h2>',
      '    <p class="text-xs text-blue-100 mt-1">ผู้ใช้งาน: <strong id="siUserFullName">' + esc(u.fullName || u.username || '-') + '</strong> • คำขอจะส่งตรงให้ <strong>ผจก.ธุรการขาย</strong> พิจารณาก่อนเข้ากระบวนการปกติ</p></div>',
      '    <div class="flex flex-wrap items-center gap-2"><button type="button" onclick="TWPSalesIntake.refreshData()" class="min-h-[44px] px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-arrows-rotate mr-1.5"></i>อัปเดตคิวล่าสุด</button><button type="button" onclick="TWPSalesIntake.scrollToForm()" class="min-h-[44px] px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold shadow cursor-pointer"><i class="fa-solid fa-plus mr-1.5"></i>สร้างคำขอใหม่</button></div>',
      '  </div>',
      '  <div id="siLeadQueuePanel" class="hidden bg-white rounded-3xl border-2 border-amber-300 shadow-sm p-5 space-y-4"></div>',
      '  <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">',
      '    <div class="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xs p-5 space-y-4" id="siFormCard">',
      '      <div class="flex items-center justify-between border-b border-slate-100 pb-3"><div><h3 class="text-base font-black text-slate-900"><i class="fa-solid fa-pen-to-square text-[#08539E] mr-2"></i>แบบฟอร์มแจ้งขอจัดอบรม</h3><p class="text-xs text-slate-500">ติ๊กเลือกประเภทอบรม เขียนรายละเอียดความจำเป็น และเช็กวันว่างก่อนส่งให้ ผจก.ธุรการขาย</p></div><span id="siDraftBadge" class="text-[11px] bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-semibold">พร้อมกรอก</span></div>',
      '      <div id="siEditBanner" class="hidden p-3 bg-amber-50 border border-amber-300 rounded-2xl flex items-center justify-between gap-2 text-xs text-amber-950"><span><i class="fa-solid fa-wrench mr-1.5 text-amber-600"></i>กำลังแก้ไขคำขอ <strong id="siEditIdLbl" class="font-mono">-</strong></span><button type="button" onclick="TWPSalesIntake.cancelEdit()" class="px-3 py-1 bg-white border border-amber-300 rounded-lg font-bold cursor-pointer">ยกเลิก</button></div>',
      '      <form id="siRequestForm" onsubmit="TWPSalesIntake.handleSubmit(event)" class="space-y-4">',
      '        <div class="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-3">',
      '          <div><span class="block text-xs font-bold text-[#08539E] mb-2">1. ประเภทการอบรม (ติ๊กเลือกได้ตั้งแต่ 1 ข้อขึ้นไป) *</span><div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' + typeChecks + '</div></div>',
      '          <div id="siOtherTypeWrap" class="hidden"><label for="siOtherTypeText" class="block text-xs font-bold text-amber-900 mb-1">ระบุรายละเอียด "อบรมอื่นๆ" *</label><input type="text" id="siOtherTypeText" placeholder="เช่น อบรมผู้บริหารสถานศึกษา, อบรมออนไลน์เฉพาะกลุ่ม..." oninput="TWPSalesIntake.saveDraft()" class="min-h-[44px] w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-sm"></div>',
      '        </div>',
      '        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">',
      '          <div><label for="siProvince" class="block text-xs font-bold text-slate-700 mb-1">2. จังหวัด *</label><select id="siProvince" required onchange="TWPSalesIntake.onProvinceChange(this.value)" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"><option value="">-- เลือกจังหวัด --</option></select></div>',
      '          <div><label for="siEventDate" class="block text-xs font-bold text-slate-700 mb-1">3. วันที่ต้องการจัดอบรม *</label><input type="date" id="siEventDate" required onchange="TWPSalesIntake.onDateChange(this.value)" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"></div>',
      '        </div>',
      '        <div id="siDateConflictBox" class="hidden p-3 rounded-2xl border text-xs"></div>',
      '        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">',
      '          <div><label for="siSchoolName" class="block text-xs font-bold text-slate-700 mb-1">4. โรงเรียน / เขตพื้นที่ / สถานที่จัด *</label><input type="text" id="siSchoolName" list="siSchoolsDatalist" required oninput="TWPSalesIntake.onSchoolInput(this.value)" placeholder="พิมพ์ชื่อโรงเรียน / สพม. / โรงแรม..." class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"><datalist id="siSchoolsDatalist"></datalist></div>',
      '          <div><label for="siCourseTopic" class="block text-xs font-bold text-slate-700 mb-1">5. หัวข้อ / หลักสูตรที่ต้องการ *</label><input type="text" id="siCourseTopic" required oninput="TWPSalesIntake.saveDraft()" placeholder="เช่น Active Learning ภาษาอังกฤษ / ค่ายวิชาการ..." class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"></div>',
      '        </div>',
      '        <div id="siLedgerHint" class="hidden p-2.5 rounded-xl border text-xs"></div>',
      '        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">',
      '          <div><label for="siTrainees" id="siTraineesLbl" class="block text-xs font-bold text-slate-700 mb-1">จำนวนผู้เข้าอบรม (คน) *</label><input type="number" id="siTrainees" min="1" value="50" required oninput="TWPSalesIntake.saveDraft()" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"></div>',
      '          <div><label for="siEstBudget" class="block text-xs font-bold text-slate-700 mb-1">งบประมาณเบื้องต้น (บาท)</label><input type="number" id="siEstBudget" min="0" value="0" oninput="TWPSalesIntake.saveDraft()" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"></div>',
      '          <div><label for="siTargetSales" class="block text-xs font-bold text-slate-700 mb-1">เป้ายอดขายที่คาดหวัง (บาท)</label><input type="number" id="siTargetSales" min="0" value="0" oninput="TWPSalesIntake.saveDraft()" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"></div>',
      '        </div>',
      '        <div><label for="siSalesBrief" class="block text-xs font-bold text-slate-700 mb-1">6. คำอธิบายรายละเอียดที่จำเป็น (ส่งให้ ผจก.ธุรการขาย พิจารณา) *</label><textarea id="siSalesBrief" rows="4" required oninput="TWPSalesIntake.saveDraft()" placeholder="ระบุบริบทลูกค้า, กลุ่มวิชา/ระดับชั้น, ความต้องการเฉพาะของโรงเรียน, วิทยากร/สถานที่เบื้องต้น หรือเงื่อนไขพิเศษที่จำเป็น..." class="w-full rounded-2xl border border-slate-300 bg-slate-50 focus:bg-white p-3 text-sm outline-none focus:border-[#08539E]"></textarea></div>',
      '        <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100"><button type="button" onclick="TWPSalesIntake.resetForm()" class="min-h-[44px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer">ล้างฟอร์ม</button><button type="submit" id="siSubmitBtn" class="min-h-[44px] px-6 py-2.5 bg-[#08539E] hover:bg-blue-900 text-white rounded-xl text-sm font-bold shadow cursor-pointer"><i class="fa-solid fa-paper-plane mr-1.5"></i>ส่งให้ ผจก.ธุรการขาย พิจารณา</button></div>',
      '      </form>',
      '    </div>',
      '    <div class="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-xs p-5 space-y-4">',
      '      <div class="border-b border-slate-100 pb-3"><h3 class="text-base font-black text-slate-900"><i class="fa-solid fa-calendar-days text-emerald-600 mr-2"></i>ปฏิทินคิวงานอบรมกลาง</h3><p class="text-[11px] text-slate-500">แสดงงานที่ ผจก.ธุรการขาย / ทีม B ลงคิวไว้แล้ว เพื่อหลีกเลี่ยงวันชนกัน</p></div>',
      '      <div class="flex items-center justify-between gap-1.5"><button type="button" onclick="TWPSalesIntake.shiftMonth(-1)" aria-label="เดือนก่อนหน้า" class="min-h-[44px] px-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-chevron-left"></i></button><div class="flex items-center gap-1.5"><strong id="siCalMonthLabel" class="text-sm font-black text-slate-900">-</strong><select id="siCalYearSelect" aria-label="เลือกปี พ.ศ." onchange="TWPSalesIntake.setCalYear(this.value)" class="min-h-[38px] rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-xs font-bold text-[#08539E] cursor-pointer"></select><button type="button" onclick="TWPSalesIntake.goToday()" class="min-h-[38px] px-2.5 bg-blue-50 hover:bg-blue-100 text-[#08539E] border border-blue-200 rounded-lg text-[11px] font-bold cursor-pointer">วันนี้</button></div><button type="button" onclick="TWPSalesIntake.shiftMonth(1)" aria-label="เดือนถัดไป" class="min-h-[44px] px-3 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-chevron-right"></i></button></div>',
      '      <div id="siCalGrid" class="grid grid-cols-7 gap-1 text-center text-xs"></div>',
      '      <div id="siCalDayDetail" class="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs space-y-2"></div>',
      '    </div>',
      '  </div>',
      '  <div class="bg-white rounded-3xl border border-slate-200 shadow-xs p-5 space-y-4">',
      '    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3"><div><h3 class="text-base font-black text-slate-900"><i class="fa-solid fa-list-check text-[#08539E] mr-2"></i>รายการคำขอจัดอบรมของฉัน &amp; สถานะการทำงาน (Role-Based Action)</h3><p class="text-xs text-slate-500">ติดตามได้ครบทุกขั้น (เซลล์ → ผจก.ธุรการขาย → ทีม B → ผู้บริหาร → จัดงาน) และกดพรีวิวรายงานฉบับเต็มได้ทันที</p></div><span id="siMyCountBadge" class="text-xs font-bold bg-blue-50 text-[#08539E] border border-blue-200 px-3 py-1 rounded-full">0 รายการ</span></div>',
      '    <div id="siMyRequestsCards" class="space-y-3"></div>',
      '  </div>',
      '</div>'
    ].join('\n');
    uiState.mounted = true;
    populateProvinces();
    restoreDraft();
  }

  function populateProvinces() {
    const sel = $('siProvince');
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = '<option value="">-- เลือกจังหวัด --</option>' + getProvincesList().map(p => '<option value="' + esc(p) + '">' + esc(p) + '</option>').join('');
    if (prev) sel.value = prev;
  }

  function getCheckedTypes() { return Array.from(document.querySelectorAll('input[name="siTypeCheck"]:checked')).map(el => el.value); }

  function onTypeCheckChange() {
    const types = getCheckedTypes(), hasOther = types.indexOf('อบรมอื่นๆ') !== -1;
    if ($('siOtherTypeWrap')) $('siOtherTypeWrap').classList.toggle('hidden', !hasOther);
    if ($('siOtherTypeText')) $('siOtherTypeText').required = hasOther;
    if ($('siTraineesLbl')) $('siTraineesLbl').textContent = types.indexOf('อบรมนักเรียน') !== -1 ? 'จำนวนนักเรียน/ผู้เข้าอบรม (คน) *' : 'จำนวนผู้เข้าอบรม (คน) *';
    saveDraft();
  }

  function onProvinceChange(prov) {
    const dl = $('siSchoolsDatalist'), schools = (global.AppState && global.AppState.masterData && global.AppState.masterData.schools) || [];
    if (dl) {
      const pClean = String(prov || '').trim();
      dl.innerHTML = schools.filter(s => !pClean || String(s.province || '').trim() === pClean).slice(0, 350).map(s => '<option value="' + esc(s.schoolName || s.name || '') + '"></option>').join('');
    }
    saveDraft();
  }

  function onSchoolInput(val) {
    const box = $('siLedgerHint');
    if (box && uiState.ledgerMap) {
      const k = normSchool(val);
      if (k.length < 3) box.classList.add('hidden');
      else {
        const hits = uiState.ledgerMap.get(k) || [];
        box.classList.remove('hidden');
        if (hits.length) {
          box.className = 'p-2.5 rounded-xl border text-xs bg-emerald-50 border-emerald-200 text-emerald-900';
          box.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i><strong>คู่ค้าเดิม 2026:</strong> ' + esc(hits[0].n) + ' (' + esc(hits[0].a) + ') • ยอดซื้อสะสม <strong>' + fmtNum(hits[0].m) + ' บ.</strong>';
        } else {
          box.className = 'p-2.5 rounded-xl border text-xs bg-blue-50 border-blue-200 text-blue-900';
          box.innerHTML = '<i class="fa-solid fa-sparkles text-blue-600 mr-1.5"></i><strong>ลูกค้าใหม่:</strong> ยังไม่พบประวัติซื้อในปี 2026 ในฐานข้อมูลกลาง';
        }
      }
    }
    saveDraft();
  }

  function onDateChange(dateStr, suppressModal) {
    const box = $('siDateConflictBox');
    const ceDate = normDateCe(dateStr);
    if (ceDate) {
      const d = new Date(ceDate + 'T00:00:00');
      if (!isNaN(d.getTime())) { uiState.calYear = d.getFullYear(); uiState.calMonth = d.getMonth(); uiState.selectedCalDate = ceDate; renderCalendar(); }
    }
    const hits = ceDate ? getSchedules().filter(s => s.eventDate === ceDate && s.eventId !== uiState.editingEventId) : [];
    if (box) {
      if (!ceDate || !hits.length) {
        box.className = ceDate ? 'p-3 rounded-2xl border text-xs bg-emerald-50 border-emerald-200 text-emerald-900' : 'hidden';
        if (ceDate) box.innerHTML = '<i class="fa-solid fa-calendar-check text-emerald-600 mr-1.5"></i><strong>วันที่ ' + esc(fmtThaiBE(ceDate)) + ' ว่าง:</strong> ยังไม่มีคิวอบรมจาก ผจก.ธุรการขาย หรือ ทีม B ในวันนี้';
      } else {
        box.className = 'p-3 rounded-2xl border text-xs bg-rose-50 border-rose-300 text-rose-950 space-y-1.5';
        box.innerHTML = '<div class="flex flex-wrap items-center justify-between gap-2"><span class="font-bold"><i class="fa-solid fa-triangle-exclamation text-rose-600 mr-1.5"></i>ไม่สามารถใช้วันที่ ' + esc(fmtThaiBE(ceDate)) + ' ได้ (มีผู้จองแล้ว ' + hits.length + ' งาน)</span><button type="button" onclick="TWPSalesIntake.showDateConflictPopup(\'' + esc(ceDate) + '\')" class="px-2.5 py-1 bg-white border border-rose-300 text-rose-800 rounded-lg font-bold cursor-pointer">ดูรายละเอียด</button></div>'
          + hits.map(h => '<div class="pl-5 text-[11px]">• <strong>' + esc(h.courseTopic || h.topicSummary) + '</strong> • ผู้ขอ: ' + esc(h.requesterName || '-') + ' • สถานที่: ' + esc(h.location || h.province || '-') + '</div>').join('');
      }
    }
    if (!suppressModal && hits.length && global.TWPSalesIntakeModals) showDateConflictPopup(ceDate);
    saveDraft();
  }

  function showDateConflictPopup(dateStr) {
    const ceDate = normDateCe(dateStr);
    const hits = getSchedules().filter(s => s.eventDate === ceDate && s.eventId !== uiState.editingEventId);
    if (!hits.length || !global.TWPSalesIntakeModals) return;
    global.TWPSalesIntakeModals.openDateConflictModal(ceDate, hits, function () {
      const inp = $('siEventDate');
      if (inp) { inp.value = ''; inp.focus(); }
      onDateChange('', true);
    });
  }

  function renderCalendar() {
    const lbl = $('siCalMonthLabel'), ySel = $('siCalYearSelect'), grid = $('siCalGrid'), detail = $('siCalDayDetail');
    if (!lbl || !grid || !detail) return;
    const y = uiState.calYear, m = uiState.calMonth, schedules = getSchedules(), byDate = {};
    lbl.textContent = TH_MONTHS[m];
    const nowY = (global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.getBangkokToday().year : new Date().getFullYear());
    const yearsSet = new Set([nowY - 1, nowY, nowY + 1, nowY + 2, y]);
    schedules.forEach(s => { if (s.eventDate) { const sy = Number(s.eventDate.slice(0, 4)); if (sy >= 2020) yearsSet.add(sy); if (!byDate[s.eventDate]) byDate[s.eventDate] = []; byDate[s.eventDate].push(s); } });
    if (ySel) {
      const yrs = Array.from(yearsSet).sort((a, b) => a - b);
      ySel.innerHTML = yrs.map(yr => '<option value="' + yr + '"' + (yr === y ? ' selected' : '') + '>พ.ศ. ' + (yr + 543) + '</option>').join('');
    }
    const firstDow = new Date(y, m, 1).getDay(), daysInMonth = new Date(y, m + 1, 0).getDate();
    let html = TH_DOW.map(d => '<div class="py-1 font-bold text-slate-500 text-[11px]">' + d + '</div>').join('');
    for (let i = 0; i < firstDow; i++) html += '<div></div>';
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
      const items = byDate[iso] || [], isSel = uiState.selectedCalDate === iso;
      const cls = isSel ? 'bg-[#08539E] text-white border-[#08539E]' : (items.length ? 'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50');
      html += '<button type="button" onclick="TWPSalesIntake.selectCalDate(\'' + iso + '\')" class="min-h-[44px] rounded-xl border p-1 flex flex-col items-center justify-center cursor-pointer transition ' + cls + '"><span class="font-bold text-xs">' + day + '</span>' + (items.length ? '<span class="text-[9px] font-black px-1.5 rounded-full ' + (isSel ? 'bg-amber-400 text-slate-950' : 'bg-amber-500 text-white') + '">' + items.length + ' งาน</span>' : '<span class="text-[9px] opacity-30">-</span>') + '</button>';
    }
    grid.innerHTML = html;
    const tDate = uiState.selectedCalDate;
    const dayItems = tDate ? (byDate[tDate] || []) : schedules.filter(s => s.eventDate.startsWith(y + '-' + String(m + 1).padStart(2, '0'))).sort((a, b) => a.eventDate.localeCompare(b.eventDate));
    detail.innerHTML = !dayItems.length
      ? '<div class="text-slate-500 text-center py-2">' + (tDate ? ('วันที่ ' + esc(fmtThaiBE(tDate)) + ' ยังไม่มีคิวงานอบรมที่ลงตารางไว้') : ('เดือน ' + TH_MONTHS[m] + ' ' + (y + 543) + ' ยังไม่มีคิวงานอบรมในปฏิทินกลาง')) + '</div>'
      : '<div class="font-bold text-slate-800">' + (tDate ? ('คิวงานวันที่ ' + esc(fmtThaiBE(tDate)) + ' (' + dayItems.length + ' งาน)') : ('คิวงานทั้งเดือน ' + TH_MONTHS[m] + ' ' + (y + 543) + ' (' + dayItems.length + ' งาน)')) + '</div>'
        + dayItems.map(it => '<div class="p-2.5 bg-white border border-slate-200 rounded-xl space-y-1"><div class="flex flex-wrap items-center justify-between gap-1"><span class="text-[11px] font-bold text-[#08539E]">' + esc(fmtThaiBE(it.eventDate)) + '</span>' + statusBadge(it.status) + '</div><div class="font-bold text-slate-900 text-xs">' + esc(it.courseTopic || it.topicSummary) + '</div><div class="text-[11px] text-slate-600"><i class="fa-solid fa-user-tie mr-1 text-[#08539E]"></i>' + esc(it.requesterName || '-') + ' • <i class="fa-solid fa-location-dot mr-1 text-emerald-600"></i>' + esc(it.location || it.province || '-') + '</div></div>').join('');
  }

  function renderLeadQueue() {
    const panel = $('siLeadQueuePanel');
    if (!panel) return;
    if (!isLeadOrAdmin()) { panel.classList.add('hidden'); return; }
    const queue = ((global.AppState && global.AppState.requests) || []).filter(r => String(r.status || '').toUpperCase() === 'WAITING_A_LEAD');
    panel.classList.remove('hidden');
    if (!queue.length) {
      panel.innerHTML = '<div class="flex items-center justify-between"><h3 class="text-base font-black text-amber-950"><i class="fa-solid fa-user-check text-amber-600 mr-2"></i>คิวพิจารณา ผจก.ธุรการขาย (คำขอจากพนักงานขาย)</h3><span class="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">ไม่มีงานค้างพิจารณา</span></div>';
      return;
    }
    const schedules = getSchedules();
    panel.innerHTML = '<div class="pb-2 border-b border-amber-200"><h3 class="text-base font-black text-amber-950"><i class="fa-solid fa-user-check text-amber-600 mr-2"></i>คิวพิจารณา ผจก.ธุรการขาย (' + queue.length + ' คำขอ)</h3><p class="text-xs text-amber-800">กด "พรีวิวรายงาน" เพื่ออ่านรายละเอียดครบถ้วน และเมื่อกด "เห็นชอบส่งต่อทีม B" คำขอจะวิ่งเข้ากระบวนการปกติและขึ้นบนปฏิทินกลางทันที</p></div>'
      + '<div class="space-y-3">' + queue.map(r => {
        const meta = r.salesIntakeMeta || (r.operationChecklist && r.operationChecklist.salesIntakeMeta) || {};
        const types = (meta.trainingTypes && meta.trainingTypes.length) ? meta.trainingTypes.join(', ') : (r.activityType || '-');
        const cCnt = schedules.filter(s => s.eventDate === normDateCe(r.eventDate) && s.eventId !== r.eventId).length;
        return '<div class="p-4 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-2.5">'
          + '<div class="flex flex-wrap items-start justify-between gap-2"><div><span class="font-mono text-xs font-bold text-[#08539E]">' + esc(r.eventId) + '</span> • <strong>' + esc(r.schoolName || '-') + '</strong> (' + esc(r.province || '-') + ')<div class="text-xs text-slate-600 mt-0.5">ผู้เสนอ: <strong>' + esc(r.saleName || r.createdBy || '-') + '</strong> • วันที่ขอจัด: <strong>' + esc(fmtThaiBE(r.eventDate)) + '</strong>' + (cCnt ? ' <span class="text-rose-700 font-bold">(ชนปฏิทิน ' + cCnt + ' งาน)</span>' : '') + '</div></div><div class="flex items-center gap-2"><div class="text-right text-xs"><div>งบเสนอ: <strong>' + fmtNum(r.estBudget) + ' บ.</strong></div><div>เป้าขาย: <strong class="text-emerald-700">' + fmtNum(r.targetSales) + ' บ.</strong> • ' + fmtNum(r.expectedTrainees) + ' คน</div></div><button type="button" onclick="TWPSalesIntake.openPreview(\'' + esc(r.eventId) + '\')" class="min-h-[44px] px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#08539E] border border-blue-200 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-eye mr-1"></i>พรีวิวรายงาน</button></div></div>'
          + '<div class="text-xs bg-white border border-slate-200 rounded-xl p-3 space-y-1"><div><span class="font-bold text-slate-700">ประเภทอบรม:</span> ' + esc(types) + (meta.otherTrainingType ? (' (' + esc(meta.otherTrainingType) + ')') : '') + '</div><div><span class="font-bold text-slate-700">หัวข้อ:</span> ' + esc(r.courseTopic || r.customTopic || '-') + '</div><div><span class="font-bold text-slate-700">คำอธิบายรายละเอียด:</span> ' + esc(meta.salesBrief || r.objective || '-') + '</div></div>'
          + '<div class="flex flex-wrap items-center gap-2"><input type="text" id="siLeadNote_' + esc(r.eventId) + '" placeholder="หมายเหตุพิจารณา (จำเป็นหากส่งกลับแก้ไข/ไม่อนุมัติ)..." class="min-h-[44px] flex-1 min-w-[200px] rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs"><button type="button" onclick="TWPSalesIntake.reviewRequest(\'' + esc(r.eventId) + '\',\'APPROVE_TO_B\')" class="min-h-[44px] px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-check mr-1"></i>เห็นชอบส่งต่อทีม B</button><button type="button" onclick="TWPSalesIntake.reviewRequest(\'' + esc(r.eventId) + '\',\'RETURN_TO_SALE\')" class="min-h-[44px] px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-rotate-left mr-1"></i>ส่งกลับแก้ไข</button><button type="button" onclick="TWPSalesIntake.reviewRequest(\'' + esc(r.eventId) + '\',\'REJECT\')" class="min-h-[44px] px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-xmark mr-1"></i>ไม่อนุมัติ</button></div></div>';
      }).join('') + '</div>';
  }

  function renderMyRequests() {
    const wrap = $('siMyRequestsCards'), cnt = $('siMyCountBadge');
    if (!wrap) return;
    const allReqs = (global.AppState && global.AppState.requests) || [];
    const mine = isSalesMember() ? allReqs.filter(isOwnedByCurrentUser) : allReqs.filter(r => isOwnedByCurrentUser(r) || (r.salesIntakeMeta && r.salesIntakeMeta.intakeStage === 'SALES_INTAKE'));
    if (cnt) cnt.textContent = mine.length + ' รายการ';
    if (!mine.length) {
      wrap.innerHTML = '<div class="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300 rounded-2xl">ยังไม่มีรายการคำขอจัดอบรมของท่าน — เริ่มติ๊กประเภทและกรอกแบบฟอร์มด้านบนได้เลยครับ</div>';
      return;
    }
    wrap.innerHTML = mine.slice().reverse().map(r => {
      const meta = r.salesIntakeMeta || (r.operationChecklist && r.operationChecklist.salesIntakeMeta) || {};
      const st = String(r.status || '').toUpperCase(), canEdit = (st === 'WAITING_A_LEAD' || st === 'RETURNED_TO_SALE') && isOwnedByCurrentUser(r);
      const typesTxt = (meta.trainingTypes && meta.trainingTypes.length) ? meta.trainingTypes.join(', ') : (r.activityType || '-');
      const stepperHtml = global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.renderWorkflowStepper(st) : statusBadge(st);
      const noteHtml = meta.leadReviewNote ? ('<div class="p-2.5 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-900"><strong><i class="fa-solid fa-comment-dots mr-1 text-orange-600"></i>หมายเหตุ ผจก.ธุรการขาย:</strong> ' + esc(meta.leadReviewNote) + '</div>') : '';
      return '<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/40 hover:bg-white transition space-y-3">'
        + '<div class="flex flex-wrap items-start justify-between gap-2">'
        + '  <div class="space-y-0.5"><div class="flex flex-wrap items-center gap-2"><span class="font-mono text-xs font-bold text-[#08539E]">' + esc(r.eventId) + '</span>' + statusBadge(st) + '</div>'
        + '    <div class="text-sm font-black text-slate-900">' + esc(r.courseTopic || r.customTopic || '-') + '</div>'
        + '    <div class="text-xs text-slate-600"><i class="fa-solid fa-school mr-1 text-emerald-600"></i>' + esc(r.schoolName || '-') + ' • จ.' + esc(r.province || '-') + ' • <i class="fa-solid fa-calendar mr-1 text-[#08539E]"></i><strong>' + esc(fmtThaiBE(r.eventDate)) + '</strong> • <span class="text-emerald-700 font-semibold">' + esc(typesTxt) + '</span></div>'
        + '  </div>'
        + '  <div class="flex flex-wrap items-center gap-2">'
        + '    <button type="button" onclick="TWPSalesIntake.openPreview(\'' + esc(r.eventId) + '\')" class="min-h-[42px] px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-[#08539E] border border-blue-200 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-eye mr-1"></i>พรีวิวรายงาน</button>'
        + (canEdit ? '<button type="button" onclick="TWPSalesIntake.startEdit(\'' + esc(r.eventId) + '\')" class="min-h-[42px] px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-pen mr-1"></i>แก้ไข</button>' : '')
        + '  </div>'
        + '</div>'
        + noteHtml
        + '<div class="bg-white p-3 rounded-2xl border border-slate-200">' + stepperHtml + '</div>'
        + '</div>';
    }).join('');
  }

  function openPreview(eventId) {
    const req = ((global.AppState && global.AppState.requests) || []).find(r => r.eventId === eventId);
    if (req && global.TWPSalesIntakeModals) global.TWPSalesIntakeModals.openPreviewModal(req);
  }

  function saveDraft() {
    try {
      const data = {
        trainingTypes: getCheckedTypes(), otherType: ($('siOtherTypeText') || {}).value || '',
        province: ($('siProvince') || {}).value || '', eventDate: ($('siEventDate') || {}).value || '', schoolName: ($('siSchoolName') || {}).value || '',
        courseTopic: ($('siCourseTopic') || {}).value || '', trainees: ($('siTrainees') || {}).value || '50',
        estBudget: ($('siEstBudget') || {}).value || '0', targetSales: ($('siTargetSales') || {}).value || '0', salesBrief: ($('siSalesBrief') || {}).value || ''
      };
      localStorage.setItem(draftKey(), JSON.stringify(data));
      if ($('siDraftBadge')) $('siDraftBadge').textContent = 'บันทึกร่างอัตโนมัติแล้ว';
      if (global.TWPSyncReminder) global.TWPSyncReminder.markDirty('มีร่างคำขอจัดอบรมที่ยังไม่ได้ส่งให้ ผจก.ธุรการขาย');
    } catch (err) { console.warn('[SalesIntake] draft save skipped:', err && err.message); }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(draftKey());
      if (!raw) return;
      const d = JSON.parse(raw), setV = (id, v) => { if ($(id)) $(id).value = v; };
      document.querySelectorAll('input[name="siTypeCheck"]').forEach(cb => { cb.checked = Array.isArray(d.trainingTypes) && d.trainingTypes.indexOf(cb.value) !== -1; });
      setV('siOtherTypeText', d.otherType || ''); setV('siProvince', d.province || ''); setV('siEventDate', d.eventDate || '');
      setV('siSchoolName', d.schoolName || ''); setV('siCourseTopic', d.courseTopic || ''); setV('siTrainees', d.trainees || '50');
      setV('siEstBudget', d.estBudget || '0'); setV('siTargetSales', d.targetSales || '0'); setV('siSalesBrief', d.salesBrief || '');
      onTypeCheckChange();
    } catch (err) { console.warn('[SalesIntake] draft restore skipped:', err && err.message); }
  }

  function startEdit(eventId) {
    const req = ((global.AppState && global.AppState.requests) || []).find(r => r.eventId === eventId);
    if (!req) return;
    const meta = req.salesIntakeMeta || (req.operationChecklist && req.operationChecklist.salesIntakeMeta) || {};
    const setV = (id, v) => { if ($(id)) $(id).value = v; };
    uiState.editingEventId = eventId;
    if ($('siEditBanner')) $('siEditBanner').classList.remove('hidden');
    if ($('siEditIdLbl')) $('siEditIdLbl').textContent = eventId;
    const types = Array.isArray(meta.trainingTypes) && meta.trainingTypes.length ? meta.trainingTypes : (req.activityType ? [req.activityType] : []);
    document.querySelectorAll('input[name="siTypeCheck"]').forEach(cb => { cb.checked = types.indexOf(cb.value) !== -1; });
    setV('siOtherTypeText', meta.otherTrainingType || ''); setV('siProvince', req.province || ''); setV('siEventDate', normDateCe(req.eventDate));
    setV('siSchoolName', req.schoolName || ''); setV('siCourseTopic', req.courseTopic || ''); setV('siTrainees', req.expectedTrainees || 50);
    setV('siEstBudget', req.estBudget || 0); setV('siTargetSales', req.targetSales || 0); setV('siSalesBrief', meta.salesBrief || req.objective || '');
    onTypeCheckChange(); onDateChange(req.eventDate || '', true); scrollToForm();
  }

  function resetForm() {
    uiState.editingEventId = ''; uiState.pendingEventId = '';
    if ($('siRequestForm')) $('siRequestForm').reset();
    ['siEditBanner', 'siDateConflictBox', 'siLedgerHint', 'siOtherTypeWrap'].forEach(id => { if ($(id)) $(id).classList.add('hidden'); });
    try { localStorage.removeItem(draftKey()); } catch (err) { console.warn('[SalesIntake] draft clear skipped:', err && err.message); }
    if (global.TWPSyncReminder) global.TWPSyncReminder.markSynced();
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    if (uiState.isSubmitting) return;
    const types = getCheckedTypes(), otherType = (($('siOtherTypeText') || {}).value || '').trim(), salesBrief = (($('siSalesBrief') || {}).value || '').trim();
    if (!types.length) { if (global.showAlert) global.showAlert('กรุณาติ๊กเลือกประเภทการอบรมอย่างน้อย 1 ข้อ', 'warning'); return; }
    if (types.indexOf('อบรมอื่นๆ') !== -1 && !otherType) { if (global.showAlert) global.showAlert('กรุณาระบุรายละเอียดสำหรับ "อบรมอื่นๆ"', 'warning'); return; }
    if (!salesBrief) { if (global.showAlert) global.showAlert('กรุณาระบุคำอธิบายรายละเอียดที่จำเป็น', 'warning'); return; }
    const u = getUser();
    if (!uiState.editingEventId && !uiState.pendingEventId) {
      uiState.pendingEventId = 'EVT-' + new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.floor(1000 + Math.random() * 9000);
    }
    const payload = {
      eventId: uiState.editingEventId || uiState.pendingEventId, intakeStage: 'SALES_INTAKE', activityType: types[0],
      trainingTypes: types, otherTrainingType: otherType, courseTopic: (($('siCourseTopic') || {}).value || '').trim(),
      customTopic: otherType, eventDate: (($('siEventDate') || {}).value || '').trim(), province: (($('siProvince') || {}).value || '').trim(),
      saleName: cleanName(u.fullName || u.username || ''), schoolName: (($('siSchoolName') || {}).value || '').trim(),
      expectedTrainees: Number(($('siTrainees') || {}).value) || 50, estBudget: Number(($('siEstBudget') || {}).value) || 0,
      targetSales: Number(($('siTargetSales') || {}).value) || 0, objective: salesBrief, salesBrief: salesBrief,
      operatorName: u.fullName || u.username || 'ฝ่ายขาย'
    };
    const btn = $('siSubmitBtn');
    uiState.isSubmitting = true;
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1.5"></i>กำลังส่งข้อมูล...'; }
    try {
      await global.postToBackend('CREATE_REQUEST_A', payload);
      if (global.showAlert) global.showAlert('ส่งคำขอ ' + payload.eventId + ' ให้ ผจก.ธุรการขาย พิจารณาเรียบร้อยแล้ว', 'success');
      resetForm();
      await refreshData();
    } catch (err) {
      if (global.TWPSyncReminder) global.TWPSyncReminder.notifyFailure((err && err.message) || 'ส่งคำขอไม่สำเร็จ');
      if (global.showAlert) global.showAlert('ส่งคำขอไม่สำเร็จ: ' + ((err && err.message) || err), 'error');
    } finally {
      uiState.isSubmitting = false;
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-1.5"></i>ส่งให้ ผจก.ธุรการขาย พิจารณา'; }
    }
  }

  async function reviewRequest(eventId, decision) {
    const noteEl = $('siLeadNote_' + eventId), note = noteEl ? noteEl.value.trim() : '';
    if ((decision === 'RETURN_TO_SALE' || decision === 'REJECT') && !note) {
      if (global.showAlert) global.showAlert('กรุณาระบุหมายเหตุหรือเหตุผลในช่องข้อความก่อนกดส่งกลับ/ไม่อนุมัติ', 'warning');
      if (noteEl) noteEl.focus();
      return;
    }
    try {
      const res = await global.postToBackend('REVIEW_SALES_INTAKE', { eventId, decision, note, operatorName: getUser().fullName || 'ผจก.ธุรการขาย' });
      if (global.showAlert) global.showAlert((res && res.data && res.data.message) || 'บันทึกผลการพิจารณาเรียบร้อยแล้ว', 'success');
      await refreshData();
    } catch (err) { if (global.showAlert) global.showAlert('บันทึกไม่สำเร็จ: ' + ((err && err.message) || err), 'error'); }
  }

  async function refreshData() { if (typeof global.fetchInitialData === 'function') await global.fetchInitialData(false); render(); }

  function updateLeadBadge() {
    const badge = $('sideBadgeSalesIntake');
    if (!badge) return;
    const reqs = (global.AppState && global.AppState.requests) || [];
    const cnt = isLeadOrAdmin()
      ? reqs.filter(r => String(r.status || '').toUpperCase() === 'WAITING_A_LEAD').length
      : reqs.filter(r => isOwnedByCurrentUser(r) && String(r.status || '').toUpperCase() === 'RETURNED_TO_SALE').length;
    badge.textContent = String(cnt);
    badge.classList.toggle('hidden', cnt === 0);
  }

  async function render() {
    await ensureAuxiliaryData();
    if (!uiState.mounted) renderShell();
    if ($('siUserFullName')) $('siUserFullName').textContent = getUser().fullName || getUser().username || '-';
    populateProvinces(); renderLeadQueue(); renderCalendar(); renderMyRequests(); updateLeadBadge();
  }

  function shiftMonth(delta) {
    uiState.calMonth += delta;
    if (uiState.calMonth < 0) { uiState.calMonth = 11; uiState.calYear -= 1; }
    if (uiState.calMonth > 11) { uiState.calMonth = 0; uiState.calYear += 1; }
    uiState.selectedCalDate = ''; renderCalendar();
  }

  function setCalYear(yr) { const n = Number(yr); if (n >= 2020 && n <= 2100) { uiState.calYear = n; uiState.selectedCalDate = ''; renderCalendar(); } }
  function goToday() { const t = global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.getBangkokToday() : { year: new Date().getFullYear(), month: new Date().getMonth() }; uiState.calYear = t.year; uiState.calMonth = t.month; uiState.selectedCalDate = ''; renderCalendar(); }
  function selectCalDate(iso) { uiState.selectedCalDate = (uiState.selectedCalDate === iso) ? '' : iso; renderCalendar(); }
  function scrollToForm() { const el = $('siFormCard'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

  global.TWPSalesIntake = {
    VERSION: MODULE_VERSION, render, refreshData, updateLeadBadge, onTypeCheckChange, onProvinceChange,
    onSchoolInput, onDateChange, showDateConflictPopup, openPreview, shiftMonth, setCalYear, goToday, selectCalDate, scrollToForm,
    saveDraft, startEdit, cancelEdit: resetForm, resetForm, handleSubmit, reviewRequest
  };
})(window);
