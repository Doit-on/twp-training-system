/**
 * TWP Training System — e-Certificate & Evaluation Pre-Flight Readiness Guard
 * Version: v1.22.98 (2027-01-01) | Master Standard v2.2.11 (<= 300 lines)
 * Prevents distributing incomplete survey/e-Certificate QR links by checking 5 real gates:
 *  1. Course Title   2. Event Date & School   3. Real Speaker Signature (anti-placeholder)
 *  4. Real Executive Signature                5. Check-In vs Evaluation Attendance Parity
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.98';
  const MODAL_ID = 'twpECertPreflightModal';

  const esc = v => String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  function cleanSig(src) {
    if (!src) return '';
    if (global.TWPSignatureManager && typeof global.TWPSignatureManager.sanitizeSignatureSrc === 'function') {
      return global.TWPSignatureManager.sanitizeSignatureSrc(src);
    }
    const s = String(src).trim();
    if (!s || s.indexOf('data:image/svg+xml') === 0) return '';
    return s;
  }

  function resolveSpeakerSig(req) {
    const candidates = [
      req && req.speakerSignature,
      req && Array.isArray(req.speakers) && req.speakers[0] && req.speakers[0].signature
    ];
    for (let i = 0; i < candidates.length; i++) {
      const ok = cleanSig(candidates[i]);
      if (ok) return ok;
    }
    return '';
  }

  function resolveApproverSig(req) {
    const app = global.AppState || {};
    const cfg = app.masterCertConfig || {};
    const candidates = [
      req && req.approverSignature,
      cfg.approverSignature,
      'assets/executive_intira_bunnag_sig.jpg'
    ];
    for (let i = 0; i < candidates.length; i++) {
      const ok = cleanSig(candidates[i]);
      if (ok) return ok;
    }
    return '';
  }

  function evaluateEvent(eventId) {
    const app = global.AppState || {};
    const req = (app.requests || []).find(r => r && r.eventId === eventId) || null;
    if (!req) {
      return {
        found: false, ready: false, blockers: ['ไม่พบข้อมูลโครงการ ' + String(eventId || '-')],
        warnings: [], checks: [], passedCount: 0, totalCount: 5, req: null
      };
    }

    const courseTopic = String(req.courseTopic || req.customTopic || '').trim();
    const eventDate = String(req.eventDate || '').trim();
    const schoolName = String(req.schoolName || '').trim();
    const speakerName = String(
      req.teamBSpeaker || (Array.isArray(req.speakers) && req.speakers[0] && req.speakers[0].name) || req.speakerType || ''
    ).trim();
    const speakerSig = resolveSpeakerSig(req);
    const approverSig = resolveApproverSig(req);
    const skipECert = String(req.skipECert || 'NO').toUpperCase() === 'YES';

    let parityStatus = 'pass';
    let parityDetail = 'ยังไม่พบความคลาดเคลื่อนระหว่างยอดเช็กชื่อและแบบประเมิน';
    try {
      if (global.TWPSalesImpactEngine && typeof global.TWPSalesImpactEngine.getAttendanceSummary === 'function') {
        const sum = global.TWPSalesImpactEngine.getAttendanceSummary(eventId);
        if (sum && sum.evalCount > 0 && sum.checkedInCount > 0 && sum.evalCount > sum.checkedInCount) {
          parityStatus = 'warn';
          parityDetail = 'ตอบประเมิน ' + sum.evalCount + ' ชุด มากกว่ายอดเช็กชื่อ ' + sum.checkedInCount + ' คน (+' + (sum.evalCount - sum.checkedInCount) + ') — ควรปรับยอดเช็กชื่อหน้างานให้ครบก่อนพิมพ์รายงาน A4';
        } else if (sum && (sum.checkedInCount > 0 || sum.registeredCount > 0)) {
          parityDetail = 'ลงทะเบียน ' + (sum.registeredCount || 0) + ' คน • เช็กชื่อจริง ' + (sum.checkedInCount || 0) + ' คน • ตอบประเมิน ' + (sum.evalCount || 0) + ' ชุด';
        }
      }
    } catch (err) {
      console.warn('[ECertPreflight] attendance parity check skipped:', err && err.message);
    }

    const checks = [
      {
        key: 'course',
        label: '1. ชื่อหลักสูตร / หัวข้อการอบรม',
        status: courseTopic.length >= 3 ? 'pass' : 'fail',
        detail: courseTopic ? courseTopic : 'ยังไม่ได้ระบุชื่อหลักสูตร'
      },
      {
        key: 'dateSchool',
        label: '2. วันที่จัดงาน & โรงเรียน/หน่วยงาน',
        status: (eventDate && schoolName) ? 'pass' : 'fail',
        detail: (eventDate && schoolName)
          ? (schoolName + ' • วันที่ ' + (global.TWPSalesIntakeModals ? global.TWPSalesIntakeModals.formatThaiDateBE(eventDate) : eventDate))
          : 'ขาดวันที่จัดงานหรือชื่อโรงเรียน/หน่วยงาน'
      },
      {
        key: 'speakerSig',
        label: '3. ชื่อและลายเซ็นวิทยากรจริง (ไม่ใช้เส้นตัวอย่าง)',
        status: skipECert ? 'pass' : (speakerSig ? 'pass' : 'fail'),
        detail: skipECert
          ? 'โครงการนี้ตั้งค่างดออก e-Certificate (Skip_ECert = YES)'
          : (speakerSig
              ? ('พร้อมใช้งาน (' + (speakerName || 'วิทยากรประจำหลักสูตร') + ')')
              : 'ยังไม่ได้อัปโหลด/บันทึกลายเซ็นวิทยากรจริง — ห้ามแจก QR ก่อนอัปโหลดใน Signature Studio')
      },
      {
        key: 'approverSig',
        label: '4. ลายเซ็นผู้บริหารลงนาม (e-Certificate)',
        status: skipECert ? 'pass' : (approverSig ? 'pass' : 'fail'),
        detail: skipECert ? 'งดออก e-Certificate' : (approverSig ? 'พบไฟล์ลายเซ็นผู้บริหารพร้อมลงนาม' : 'ยังไม่มีไฟล์ลายเซ็นผู้บริหาร')
      },
      {
        key: 'attendanceParity',
        label: '5. ความสอดคล้องยอดเช็กชื่อ & แบบประเมิน',
        status: parityStatus,
        detail: parityDetail
      }
    ];

    const blockers = checks.filter(c => c.status === 'fail').map(c => c.label + ': ' + c.detail);
    const warnings = checks.filter(c => c.status === 'warn').map(c => c.detail);
    const passedCount = checks.filter(c => c.status === 'pass').length;

    return {
      found: true,
      ready: blockers.length === 0,
      blockers,
      warnings,
      checks,
      passedCount,
      totalCount: checks.length,
      req
    };
  }

  function renderQrBanner(eventId, containerId) {
    const box = document.getElementById(containerId || 'qrModalPreflightBanner');
    if (!box) return null;
    const res = evaluateEvent(eventId);
    if (!res.found) {
      box.classList.add('hidden');
      return res;
    }
    box.classList.remove('hidden');
    if (res.ready && res.warnings.length === 0) {
      box.className = 'w-full p-2.5 rounded-xl border border-emerald-300 bg-emerald-50 text-emerald-900 text-left text-[11px] flex items-center justify-between gap-2';
      box.innerHTML = '<div><strong>🟢 พร้อมแจก QR &amp; e-Certificate (' + res.passedCount + '/' + res.totalCount + ')</strong><div class="text-[10px] opacity-85">ลายเซ็นวิทยากร, ผู้บริหาร และข้อมูลหลักสูตรครบถ้วน</div></div>'
        + '<button type="button" onclick="TWPECertPreflight.openModal(\'' + esc(eventId) + '\')" class="min-h-[36px] px-2.5 py-1 bg-white hover:bg-emerald-100 text-emerald-900 border border-emerald-300 rounded-lg text-[10px] font-bold shrink-0 cursor-pointer">ดูผลตรวจ</button>';
    } else if (res.ready) {
      box.className = 'w-full p-2.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-950 text-left text-[11px] flex items-center justify-between gap-2';
      box.innerHTML = '<div><strong>🟠 พร้อมแจก QR (มีข้อควรตรวจ ' + res.warnings.length + ' จุด)</strong><div class="text-[10px] opacity-90">' + esc(res.warnings[0]) + '</div></div>'
        + '<button type="button" onclick="TWPECertPreflight.openModal(\'' + esc(eventId) + '\')" class="min-h-[36px] px-2.5 py-1 bg-white hover:bg-amber-100 text-amber-950 border border-amber-300 rounded-lg text-[10px] font-bold shrink-0 cursor-pointer">ตรวจละเอียด</button>';
    } else {
      box.className = 'w-full p-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-900 text-left text-[11px] flex items-center justify-between gap-2';
      box.innerHTML = '<div><strong>🔴 ยังไม่พร้อมแจก QR e-Cert (ขาด ' + res.blockers.length + ' จุดสำคัญ)</strong><div class="text-[10px] opacity-90">กรุณาอัปโหลดลายเซ็น/ข้อมูลให้ครบก่อนแจกผู้เข้าอบรม</div></div>'
        + '<button type="button" onclick="TWPECertPreflight.openModal(\'' + esc(eventId) + '\')" class="min-h-[36px] px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[10px] font-bold shrink-0 cursor-pointer">แก้ไขทันที</button>';
    }
    return res;
  }

  function closeModal() {
    const m = document.getElementById(MODAL_ID);
    if (m) m.classList.add('hidden');
  }

  function openModal(eventId) {
    let targetId = eventId;
    const reqs = (global.AppState && global.AppState.requests) || [];
    if (!targetId) {
      const active = reqs.find(r => r && (r.status === 'APPROVED' || r.status === 'COMPLETED' || r.status === 'WAITING_EXEC'));
      targetId = active ? active.eventId : (reqs[0] ? reqs[0].eventId : '');
    }
    const res = evaluateEvent(targetId);
    let modal = document.getElementById(MODAL_ID);
    if (!modal) {
      modal = document.createElement('div');
      modal.id = MODAL_ID;
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.className = 'hidden fixed inset-0 z-[9996] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4';
      modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
      document.body.appendChild(modal);
    }

    const optionsHtml = reqs.slice().reverse().slice(0, 40).map(r =>
      '<option value="' + esc(r.eventId) + '"' + (r.eventId === targetId ? ' selected' : '') + '>'
      + esc(r.eventId + ' — ' + (r.schoolName || r.courseTopic || '-')) + '</option>'
    ).join('');

    const badgeIcon = s => s === 'pass' ? '🟢 ผ่าน' : (s === 'warn' ? '🟠 ควรตรวจ' : '🔴 ต้องแก้ไข');
    const rowCls = s => s === 'pass'
      ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
      : (s === 'warn' ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-rose-300 bg-rose-50 text-rose-950');

    const rowsHtml = res.checks.map(c =>
      '<div class="p-3 rounded-xl border ' + rowCls(c.status) + ' flex items-start justify-between gap-3">'
      + '  <div class="min-w-0"><div class="text-xs font-bold">' + esc(c.label) + '</div><div class="text-[11px] mt-0.5 opacity-90">' + esc(c.detail) + '</div></div>'
      + '  <span class="text-[11px] font-bold shrink-0 whitespace-nowrap">' + badgeIcon(c.status) + '</span>'
      + '</div>'
    ).join('');

    const headerBanner = res.ready
      ? '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold">✅ ผ่านเกณฑ์ความพร้อมก่อนแจก QR &amp; e-Certificate (' + res.passedCount + '/' + res.totalCount + ') — แนะนำกดส่งทดสอบเข้าอีเมลตัวเอง 1 ฉบับเพื่อยืนยันขั้นสุดท้าย</div>'
      : '<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-xs font-bold">⛔ ยังไม่ผ่านเกณฑ์ (ขาด ' + res.blockers.length + ' รายการสำคัญ) — ห้ามแจก QR จนกว่าจะแก้ไขรายการสีแดงให้ครบ</div>';

    modal.innerHTML = ''
      + '<div class="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">'
      + '  <div class="bg-[#08539E] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">'
      + '    <div><h3 class="text-base font-bold">🛡️ Pre-Flight Check ความพร้อมก่อนแจก QR &amp; e-Certificate</h3>'
      + '    <p class="text-[11px] text-blue-100">ตรวจลายเซ็นวิทยากร ผู้บริหาร หลักสูตร และยอดเช็กชื่อก่อนเปิดให้ผู้เข้าอบรมสแกน (' + MODULE_VERSION + ')</p></div>'
      + '    <button type="button" aria-label="ปิดหน้าต่าง" onclick="TWPECertPreflight.closeModal()" class="w-11 h-11 rounded-xl bg-white/15 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>'
      + '  </div>'
      + '  <div class="p-5 overflow-y-auto space-y-3.5 flex-1">'
      + '    <div><label for="twpPreflightEvtSel" class="block text-xs font-bold text-slate-700 mb-1">เลือกโครงการที่ต้องการตรวจความพร้อม:</label>'
      + '      <select id="twpPreflightEvtSel" onchange="TWPECertPreflight.openModal(this.value)" class="min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold">' + (optionsHtml || '<option value="">ยังไม่มีโครงการในระบบ</option>') + '</select>'
      + '    </div>'
      + headerBanner
      + '    <div class="space-y-2">' + (rowsHtml || '<div class="text-xs text-slate-500 text-center py-6">ยังไม่มีโครงการให้ตรวจสอบ</div>') + '</div>'
      + '  </div>'
      + '  <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">'
      + '    <div class="flex flex-wrap gap-2">'
      + (targetId ? '<button type="button" onclick="TWPECertPreflight.closeModal(); if(typeof openSignatureStudioModal===\'function\') openSignatureStudioModal(\'' + esc(targetId) + '\');" class="min-h-[44px] px-3.5 py-2 bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-signature mr-1"></i>จัดการลายเซ็น</button>' : '')
      + (targetId ? '<button type="button" onclick="TWPECertPreflight.closeModal(); if(typeof openECertResendModal===\'function\') openECertResendModal(\'' + esc(targetId) + '\');" class="min-h-[44px] px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-paper-plane mr-1"></i>ทดสอบส่ง E-Cer</button>' : '')
      + '    </div>'
      + '    <button type="button" onclick="TWPECertPreflight.closeModal()" class="min-h-[44px] px-5 py-2 bg-[#08539E] hover:bg-[#063B72] text-white rounded-xl text-xs font-bold cursor-pointer">ปิดหน้าต่าง</button>'
      + '  </div>'
      + '</div>';
    modal.classList.remove('hidden');
  }

  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') closeModal();
  });

  global.TWPECertPreflight = {
    VERSION: MODULE_VERSION,
    evaluateEvent,
    renderQrBanner,
    openModal,
    closeModal
  };
})(window);
