/**
 * TWP Sales Intake Modals & Role-Based Action Stepper (v1.22.94)
 * Strict Module-First (<= 260 lines):
 *  - 5-Step Role-Based Action Workflow Stepper Card (Sales -> ผจก.ธุรการขาย -> Team B -> Exec -> Approved)
 *  - Full Request Detail Preview Popup Modal + A4 Print (TH Sarabun New, บริษัท พีดูเอ็ด จำกัด)
 *  - Date Collision Alert Popup Modal (shows Course Topic, Requester Name, School/Location & Status)
 */
(function (global) {
  'use strict';

  const VERSION = 'v1.22.97';
  const TH_SHORT_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmtNum = n => (Number(n) || 0).toLocaleString('en-US', { maximumFractionDigits: 0 });

  function getBangkokToday() {
    const bkk = new Date(Date.now() + 7 * 3600000);
    const y = bkk.getUTCFullYear(), m = bkk.getUTCMonth(), d = bkk.getUTCDate();
    return {
      year: y, month: m, day: d, yearBE: y + 543,
      isoCe: y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0')
    };
  }

  function normalizeDateIsoCe(raw) {
    const s = String(raw || '').trim();
    if (!s) return '';
    let y = 0, m = 0, d = 0;
    const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    const dmy = !iso ? s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/) : null;
    if (iso) { y = Number(iso[1]); m = Number(iso[2]); d = Number(iso[3]); }
    else if (dmy) { d = Number(dmy[1]); m = Number(dmy[2]); y = Number(dmy[3]); }
    else { return s.slice(0, 10); }
    if (y >= 2400) y -= 543; // Convert Thai Buddhist Era (2568/2569/2570...) to CE (2025/2026/2027...)
    if (y < 1900 || m < 1 || m > 12 || d < 1 || d > 31) return s.slice(0, 10);
    return y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0');
  }

  function formatThaiDateBE(raw) {
    const ce = normalizeDateIsoCe(raw);
    const m = ce.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return String(raw || '-');
    return Number(m[3]) + ' ' + TH_SHORT_MONTHS[Number(m[2]) - 1] + ' ' + (Number(m[1]) + 543);
  }

  function getWorkflowProgress(status) {
    const s = String(status || '').toUpperCase();
    const steps = [
      { key: 'SALE', label: '1. เซลล์ส่งคำขอ', role: 'พนักงานขาย' },
      { key: 'A_LEAD', label: '2. ผจก.ธุรการขาย', role: 'ผจก.ธุรการขาย' },
      { key: 'TEAM_B', label: '3. ฝ่ายวิชาการ', role: 'ทีม B' },
      { key: 'EXEC', label: '4. ผู้บริหารอนุมัติ', role: 'ผู้บริหาร' },
      { key: 'DONE', label: '5. จัดอบรมจริง', role: 'จัดงาน/สรุปผล' }
    ];
    let activeIdx = 1, stateTag = 'ACTIVE', holderText = 'ผจก.ธุรการขาย (รอกลั่นกรอง)';
    if (s === 'WAITING_A_LEAD') { activeIdx = 1; holderText = 'ผจก.ธุรการขาย (รอพิจารณา)'; }
    else if (s === 'RETURNED_TO_SALE') { activeIdx = 0; stateTag = 'WARN'; holderText = 'พนักงานขาย (ส่งกลับให้แก้ไข)'; }
    else if (s === 'REJECTED_BY_A_LEAD' || s === 'REJECTED') { activeIdx = 1; stateTag = 'REJECT'; holderText = 'ไม่ผ่านการพิจารณา / ยุติคำขอ'; }
    else if (s === 'WAITING_B') { activeIdx = 2; holderText = 'ฝ่ายวิชาการ (ทีม B กำลังตรวจหลักสูตร/คิว)'; }
    else if (s === 'WAITING_EXEC') { activeIdx = 3; holderText = 'ผู้บริหาร (รอพิจารณาอนุมัติงบประมาณ)'; }
    else if (s === 'APPROVED') { activeIdx = 4; holderText = 'อนุมัติแล้ว — พร้อมจัดงานอบรม'; }
    else if (s === 'COMPLETED') { activeIdx = 5; holderText = 'จัดอบรมและสรุปผลเสร็จสิ้นแล้ว'; }
    return { steps, activeIdx, stateTag, holderText };
  }

  function renderWorkflowStepper(status) {
    const info = getWorkflowProgress(status);
    const pillCls = info.stateTag === 'WARN'
      ? 'bg-orange-100 text-orange-900 border-orange-300'
      : (info.stateTag === 'REJECT' ? 'bg-rose-100 text-rose-800 border-rose-300'
        : (info.activeIdx >= 4 ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-blue-50 text-[#08539E] border-blue-200'));
    const nodes = info.steps.map((st, idx) => {
      const done = idx < info.activeIdx && info.stateTag !== 'REJECT';
      const cur = idx === info.activeIdx;
      let boxCls = 'bg-slate-50 border-slate-200 text-slate-400';
      let icon = '<i class="fa-regular fa-circle text-[10px]"></i>';
      if (done) {
        boxCls = 'bg-emerald-50 border-emerald-300 text-emerald-900';
        icon = '<i class="fa-solid fa-circle-check text-emerald-600 text-xs"></i>';
      } else if (cur && info.stateTag === 'WARN') {
        boxCls = 'bg-orange-50 border-orange-400 text-orange-950 ring-2 ring-orange-200';
        icon = '<i class="fa-solid fa-rotate-left text-orange-600 text-xs"></i>';
      } else if (cur && info.stateTag === 'REJECT') {
        boxCls = 'bg-rose-50 border-rose-400 text-rose-900';
        icon = '<i class="fa-solid fa-circle-xmark text-rose-600 text-xs"></i>';
      } else if (cur) {
        boxCls = 'bg-blue-50 border-[#08539E] text-[#08539E] ring-2 ring-blue-200';
        icon = '<i class="fa-solid fa-clock text-[#08539E] text-xs"></i>';
      }
      return '<div class="rounded-xl border px-2 py-1.5 text-center transition ' + boxCls + '">'
        + '<div class="flex items-center justify-center gap-1 font-bold text-[11px] leading-tight">' + icon + '<span>' + esc(st.label) + '</span></div>'
        + '<div class="text-[10px] opacity-80 truncate">' + esc(st.role) + '</div>'
        + '</div>';
    }).join('');
    return '<div class="space-y-2">'
      + '<div class="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">'
      + '  <span class="font-bold text-slate-600"><i class="fa-solid fa-diagram-project mr-1 text-[#08539E]"></i>ลำดับการทำงาน (Role-Based Action):</span>'
      + '  <span class="px-2.5 py-0.5 rounded-full border font-bold ' + pillCls + '">ขั้นตอนปัจจุบัน: ' + esc(info.holderText) + '</span>'
      + '</div>'
      + '<div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">' + nodes + '</div>'
      + '</div>';
  }

  function ensureModalRoot(id) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('div');
      el.id = id;
      el.className = 'hidden fixed inset-0 z-[9996] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 no-print';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.addEventListener('click', function (e) { if (e.target === el) el.classList.add('hidden'); });
      document.body.appendChild(el);
    }
    return el;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function openDateConflictModal(dateStr, hits, onPickAnother) {
    const modal = ensureModalRoot('twpDateConflictModal');
    const dateLabel = formatThaiDateBE(dateStr);
    const itemsHtml = (hits || []).map(h => {
      const topic = h.courseTopic || h.topicSummary || h.activityType || 'กิจกรรมอบรม';
      const requester = h.requesterName || 'ฝ่ายขาย / ทีมงานระบบ';
      const loc = h.location || [h.schoolName, h.province].filter(Boolean).join(' • ') || h.province || 'ไม่ระบุสถานที่';
      const types = (Array.isArray(h.trainingTypes) && h.trainingTypes.length) ? h.trainingTypes.join(', ') : (h.activityType || '-');
      return '<div class="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-1.5 text-xs">'
        + '<div class="flex flex-wrap items-center justify-between gap-2">'
        + '  <span class="font-black text-rose-900 text-sm"><i class="fa-solid fa-book-open mr-1.5 text-rose-600"></i>' + esc(topic) + '</span>'
        + '  <span class="px-2 py-0.5 rounded-full bg-white border border-rose-300 text-rose-800 font-bold text-[10px]">' + esc(h.status || 'ลงคิวแล้ว') + '</span>'
        + '</div>'
        + '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1 text-slate-700">'
        + '  <div><i class="fa-solid fa-user-tie text-[#08539E] mr-1.5"></i><strong>ผู้ขอจัดอบรม:</strong> ' + esc(requester) + '</div>'
        + '  <div><i class="fa-solid fa-location-dot text-emerald-600 mr-1.5"></i><strong>สถานที่:</strong> ' + esc(loc) + '</div>'
        + '</div>'
        + '<div class="text-[11px] text-slate-500"><i class="fa-solid fa-tags mr-1"></i>ประเภท: ' + esc(types) + '</div>'
        + '</div>';
    }).join('');

    modal.innerHTML =
      '<div class="bg-white rounded-3xl max-w-xl w-full max-h-[88vh] flex flex-col shadow-2xl border-2 border-rose-300 overflow-hidden">'
      + '<div class="bg-gradient-to-r from-rose-700 to-amber-700 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">'
      + '  <div class="flex items-center gap-3">'
      + '    <div class="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-xl shrink-0"><i class="fa-solid fa-calendar-xmark"></i></div>'
      + '    <div><h3 class="text-base font-black">ไม่สามารถใช้วันที่ ' + esc(dateLabel) + ' ได้</h3><p class="text-xs text-rose-100">มีผู้เลือกจองคิวจัดอบรมในวันดังกล่าวไปแล้ว ' + (hits ? hits.length : 0) + ' รายการ</p></div>'
      + '  </div>'
      + '  <button type="button" aria-label="ปิดหน้าต่างแจ้งเตือนวันชนกัน" onclick="TWPSalesIntakeModals.closeConflict()" class="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>'
      + '</div>'
      + '<div class="p-5 overflow-y-auto space-y-3">'
      + '  <div class="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-950 font-semibold leading-relaxed">'
      + '    <i class="fa-solid fa-triangle-exclamation text-amber-600 mr-1.5"></i>วันที่ <strong>' + esc(dateLabel) + '</strong> มีผู้จองคิวจัดอบรมไว้ในปฏิทินกลางแล้ว กรุณาเปลี่ยนไปเลือกวันที่ว่างอื่น หรือประสานงานกับ <strong>ผจก.ธุรการขาย</strong> หากต้องการจัดร่วมกัน'
      + '  </div>'
      + '  <div class="space-y-2.5">' + itemsHtml + '</div>'
      + '</div>'
      + '<div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-end gap-2 shrink-0">'
      + '  <button type="button" id="twpBtnConflictClose" onclick="TWPSalesIntakeModals.closeConflict()" class="min-h-[44px] px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl text-xs font-bold cursor-pointer">รับทราบ (ปิดหน้าต่าง)</button>'
      + '  <button type="button" id="twpBtnConflictChangeDate" class="min-h-[44px] px-5 py-2 bg-[#08539E] hover:bg-blue-900 text-white rounded-xl text-xs font-bold shadow cursor-pointer"><i class="fa-solid fa-calendar-day mr-1.5"></i>เปลี่ยนวันที่จัดใหม่</button>'
      + '</div>'
      + '</div>';
    modal.classList.remove('hidden');
    const changeBtn = document.getElementById('twpBtnConflictChangeDate');
    if (changeBtn) {
      changeBtn.onclick = function () {
        closeModal('twpDateConflictModal');
        if (typeof onPickAnother === 'function') onPickAnother();
      };
    }
  }

  let currentPreviewReq = null;

  function openPreviewModal(req) {
    if (!req) return;
    currentPreviewReq = req;
    const modal = ensureModalRoot('twpIntakePreviewModal');
    const meta = req.salesIntakeMeta || (req.operationChecklist && req.operationChecklist.salesIntakeMeta) || {};
    const types = (Array.isArray(meta.trainingTypes) && meta.trainingTypes.length) ? meta.trainingTypes : (req.activityType ? [req.activityType] : ['-']);
    const budget = Number(req.estBudget) || 0;
    const targetSales = Number(req.targetSales) || 0;
    const trainees = Number(req.expectedTrainees) || 0;
    const costPerHead = trainees > 0 ? Math.round(budget / trainees) : 0;
    const roiPct = targetSales > 0 ? ((budget / targetSales) * 100).toFixed(1) : '-';
    const brief = meta.salesBrief || req.objective || '-';
    const timeline = Array.isArray(meta.timeline) ? meta.timeline : [];

    const tlHtml = timeline.length
      ? '<div class="space-y-1.5">' + timeline.slice().reverse().map(t =>
          '<div class="flex items-start gap-2 text-[11px] p-2 rounded-xl bg-slate-50 border border-slate-200">'
          + '<i class="fa-solid fa-clock-rotate-left text-[#08539E] mt-0.5"></i>'
          + '<div><span class="font-bold text-slate-800">' + esc(t.by || '-') + '</span> <span class="text-slate-400">(' + esc(String(t.at || '').slice(0, 16).replace('T', ' ')) + ')</span>'
          + '<div class="text-slate-600">' + esc(t.note || t.action || '') + '</div></div></div>'
        ).join('') + '</div>'
      : '<div class="text-xs text-slate-400">ส่งเข้าระบบเมื่อ ' + esc(String(req.createdAt || '').slice(0, 16).replace('T', ' ')) + '</div>';

    modal.innerHTML =
      '<div class="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">'
      + '<div class="bg-[#08539E] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">'
      + '  <div class="min-w-0">'
      + '    <div class="text-[11px] text-blue-200 font-mono">รายงานพรีวิวคำขอจัดอบรม • ' + esc(req.eventId || '-') + '</div>'
      + '    <h3 class="text-base sm:text-lg font-black truncate">' + esc(req.courseTopic || req.customTopic || 'รายละเอียดคำขอจัดอบรม') + '</h3>'
      + '  </div>'
      + '  <div class="flex items-center gap-2 shrink-0">'
      + '    <button type="button" onclick="TWPSalesIntakeModals.printPreviewA4()" class="min-h-[44px] px-3.5 py-2 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs font-bold border border-white/25 cursor-pointer"><i class="fa-solid fa-print mr-1"></i>พิมพ์ A4</button>'
      + '    <button type="button" aria-label="ปิดหน้าต่างพรีวิว" onclick="TWPSalesIntakeModals.closePreview()" class="w-11 h-11 rounded-xl bg-white/15 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>'
      + '  </div>'
      + '</div>'
      + '<div class="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4 text-xs sm:text-sm">'
      + '  <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">' + renderWorkflowStepper(req.status) + '</div>'
      + '  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">'
      + '    <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-1.5">'
      + '      <div class="text-[11px] font-bold text-slate-400 uppercase">ข้อมูลโครงการและสถานที่</div>'
      + '      <div><strong>โรงเรียน / หน่วยงาน:</strong> ' + esc(req.schoolName || '-') + '</div>'
      + '      <div><strong>จังหวัด:</strong> ' + esc(req.province || '-') + '</div>'
      + '      <div><strong>วันที่ขอจัดอบรม:</strong> <span class="font-bold text-[#08539E]">' + esc(formatThaiDateBE(req.eventDate)) + '</span></div>'
      + '      <div><strong>พนักงานขายผู้ขอ:</strong> ' + esc(req.saleName || req.createdBy || '-') + '</div>'
      + '    </div>'
      + '    <div class="p-3.5 rounded-2xl border border-slate-200 bg-white space-y-1.5">'
      + '      <div class="text-[11px] font-bold text-slate-400 uppercase">ตัวเลขงบประมาณ &amp; ความคุ้มค่า</div>'
      + '      <div><strong>จำนวนผู้เข้าอบรม:</strong> ' + fmtNum(trainees) + ' คน</div>'
      + '      <div><strong>งบประมาณเบื้องต้น:</strong> <span class="font-bold text-slate-900">' + fmtNum(budget) + ' บาท</span>' + (costPerHead ? (' (' + fmtNum(costPerHead) + ' บ./คน)') : '') + '</div>'
      + '      <div><strong>เป้ายอดขายที่คาดหวัง:</strong> <span class="font-bold text-emerald-700">' + fmtNum(targetSales) + ' บาท</span></div>'
      + '      <div><strong>สัดส่วนงบต่อเป้ายอดขาย (Cost-to-Sales):</strong> <strong>' + esc(roiPct) + '%</strong></div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="p-3.5 rounded-2xl border border-blue-200 bg-blue-50/50 space-y-1.5">'
      + '    <div class="text-xs font-bold text-[#08539E]">ประเภทการอบรมที่เลือก</div>'
      + '    <div class="flex flex-wrap gap-1.5">' + types.map(t => '<span class="px-2.5 py-1 rounded-lg bg-white border border-blue-200 text-xs font-bold text-[#08539E]">✓ ' + esc(t) + '</span>').join('') + (meta.otherTrainingType ? ('<span class="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-xs font-bold text-amber-900">อื่นๆ: ' + esc(meta.otherTrainingType) + '</span>') : '') + '</div>'
      + '  </div>'
      + '  <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-1.5">'
      + '    <div class="text-xs font-bold text-slate-700"><i class="fa-solid fa-align-left text-[#08539E] mr-1.5"></i>คำอธิบายรายละเอียดที่จำเป็นจากพนักงานขาย</div>'
      + '    <div class="whitespace-pre-wrap text-slate-800 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-100">' + esc(brief) + '</div>'
      + '  </div>'
      + (meta.leadReviewNote ? ('<div class="p-3.5 rounded-2xl border border-orange-300 bg-orange-50 text-orange-950 text-xs"><strong><i class="fa-solid fa-comment-dots mr-1.5 text-orange-600"></i>หมายเหตุจาก ผจก.ธุรการขาย:</strong> ' + esc(meta.leadReviewNote) + '</div>') : '')
      + '  <div class="space-y-1.5"><div class="text-xs font-bold text-slate-700">ประวัติการส่งและพิจารณา (Timeline)</div>' + tlHtml + '</div>'
      + '</div>'
      + '<div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0">'
      + '  <button type="button" onclick="TWPSalesIntakeModals.closePreview()" class="min-h-[44px] px-5 py-2 bg-[#08539E] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer">ปิดหน้าต่าง</button>'
      + '</div>'
      + '</div>';
    modal.classList.remove('hidden');
  }

  function printPreviewA4() {
    const r = currentPreviewReq;
    if (!r) return;
    const meta = r.salesIntakeMeta || (r.operationChecklist && r.operationChecklist.salesIntakeMeta) || {};
    const types = (Array.isArray(meta.trainingTypes) && meta.trainingTypes.length) ? meta.trainingTypes.join(', ') : (r.activityType || '-');
    const win = global.open('', '_blank', 'width=860,height=900');
    if (!win) { if (typeof global.showToast === 'function') global.showToast({ variant: 'warning', title: 'หน้าต่างพิมพ์ถูกบล็อก', message: 'กรุณาอนุญาต Pop-up เพื่อพิมพ์เอกสาร A4' }); return; }
    win.document.write(
      '<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>รายงานคำขอจัดอบรม ' + esc(r.eventId) + '</title>'
      + '<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">'
      + '<style>@page{size:A4 portrait;margin:15mm;}body{font-family:"TH Sarabun New","Sarabun",sans-serif;font-size:15pt;color:#0f172a;line-height:1.45;margin:0;}h1{font-size:20pt;color:#08539E;margin:0;}table{width:100%;border-collapse:collapse;margin:12px 0;}th,td{border:1px solid #94a3b8;padding:6px 8px;text-align:left;vertical-align:top;}th{background:#eff6ff;width:28%;}</style>'
      + '</head><body>'
      + '<h1>รายงานรายละเอียดคำขอจัดกิจกรรมอบรม</h1><div>บริษัท พีดูเอ็ด จำกัด • รหัสคำขอ: ' + esc(r.eventId) + ' • สถานะ: ' + esc(getWorkflowProgress(r.status).holderText) + '</div>'
      + '<table>'
      + '<tr><th>หัวข้อ / หลักสูตร</th><td>' + esc(r.courseTopic || r.customTopic || '-') + '</td></tr>'
      + '<tr><th>ประเภทการอบรม</th><td>' + esc(types) + (meta.otherTrainingType ? (' (' + esc(meta.otherTrainingType) + ')') : '') + '</td></tr>'
      + '<tr><th>โรงเรียน / หน่วยงาน / จังหวัด</th><td>' + esc(r.schoolName || '-') + ' • จ.' + esc(r.province || '-') + '</td></tr>'
      + '<tr><th>วันที่ขอจัดอบรม</th><td>' + esc(formatThaiDateBE(r.eventDate)) + '</td></tr>'
      + '<tr><th>พนักงานขายผู้เสนอ</th><td>' + esc(r.saleName || r.createdBy || '-') + '</td></tr>'
      + '<tr><th>จำนวนผู้เข้าอบรม / งบ / เป้าขาย</th><td>' + fmtNum(r.expectedTrainees) + ' คน • งบ ' + fmtNum(r.estBudget) + ' บาท • เป้ายอดขาย ' + fmtNum(r.targetSales) + ' บาท</td></tr>'
      + '<tr><th>คำอธิบายรายละเอียดที่จำเป็น</th><td style="white-space:pre-wrap;">' + esc(meta.salesBrief || r.objective || '-') + '</td></tr>'
      + (meta.leadReviewNote ? ('<tr><th>หมายเหตุ ผจก.ธุรการขาย</th><td>' + esc(meta.leadReviewNote) + '</td></tr>') : '')
      + '</table>'
      + '<script>window.onload=function(){setTimeout(function(){window.focus();window.print();},400);};<\/script></body></html>'
    );
    win.document.close();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal('twpDateConflictModal'); closeModal('twpIntakePreviewModal'); }
  });

  global.TWPSalesIntakeModals = {
    VERSION, getBangkokToday, normalizeDateIsoCe, formatThaiDateBE,
    renderWorkflowStepper, getWorkflowProgress, openPreviewModal, openDateConflictModal, printPreviewA4,
    closePreview: function () { closeModal('twpIntakePreviewModal'); },
    closeConflict: function () { closeModal('twpDateConflictModal'); }
  };
})(window);
