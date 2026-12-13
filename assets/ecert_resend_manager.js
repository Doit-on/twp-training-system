/**
 * TWP Training System — e-Certificate Batch Resend Manager (v1.22.80)
 * Modular Strangler Add-on: Safe, guarded re-dispatch of official e-Certificates
 * with real Drive signatures, Admin test-preview mode, CHECKED_IN filter, and CSV audit log.
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.80';
  const FALLBACK_GAS_URL = 'https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec';

  const state = {
    eventId: '',
    checkedInOnly: true,
    previewData: null,
    dispatchResults: [],
    isBusy: false
  };

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtNum(n) {
    const num = Number(n) || 0;
    return num.toLocaleString('th-TH');
  }

  function getGasUrl() {
    return (
      (global.AppState && global.AppState.gasEndpoint) ||
      global.GAS_WEB_APP_URL ||
      global.DEFAULT_GAS_ENDPOINT ||
      localStorage.getItem('twp_gas_endpoint') ||
      FALLBACK_GAS_URL
    );
  }

  function getOperatorName() {
    const u = global.AppState && global.AppState.currentUser;
    return (u && (u.fullName || u.name || u.username)) || 'Admin';
  }

  async function callGas(action, payload, timeoutMs) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 35000) : null;
    try {
      const resp = await fetch(getGasUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: action, payload: payload || {} }),
        signal: ctrl ? ctrl.signal : undefined
      });
      const json = await resp.json();
      if (!json || json.status !== 'SUCCESS') {
        throw new Error((json && json.message) || 'ระบบคลาวด์ปฏิเสธคำขอ');
      }
      return json.data || {};
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function ensureModalExists() {
    if (document.getElementById('ecertResendModal')) return;
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<div id="ecertResendModal" class="hidden fixed inset-0 z-[70] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
  <div class="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto">
    <div class="bg-gradient-to-r from-[#08539E] to-blue-800 px-5 py-4 flex items-center justify-between text-white">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-2xl bg-white/15 flex items-center justify-center text-amber-300 text-lg"><i class="fa-solid fa-paper-plane"></i></div>
        <div>
          <h3 class="text-base sm:text-lg font-extrabold leading-tight">จัดส่ง e-Certificate ฉบับสมบูรณ์ซ้ำ (Batch Re-Send)</h3>
          <p class="text-[11px] text-blue-100">อัปเดตลายเซ็นวิทยากรจริง • ทดสอบเข้าอีเมลแอดมินก่อนส่งจริงได้ • ${MODULE_VERSION}</p>
        </div>
      </div>
      <button type="button" id="ecertResendCloseBtn" class="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"><i class="fa-solid fa-xmark text-base"></i></button>
    </div>
    <div class="p-4 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
      <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div class="sm:col-span-8">
          <label class="block text-xs font-bold text-slate-700 mb-1">1. เลือกโครงการที่ต้องการจัดส่ง e-Certificate ใหม่</label>
          <select id="ecertResendEventSelect" class="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-300 rounded-xl bg-slate-50 font-semibold text-slate-800"></select>
        </div>
        <div class="sm:col-span-4">
          <button type="button" id="ecertResendRefreshBtn" class="w-full py-2.5 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl border border-slate-300 cursor-pointer flex items-center justify-center gap-1.5"><i class="fa-solid fa-rotate"></i><span>ตรวจสอบความพร้อม</span></button>
        </div>
      </div>
      <div class="flex flex-wrap items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-xs">
        <span class="font-bold text-slate-700">กลุ่มเป้าหมาย:</span>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-emerald-800"><input type="radio" name="ecertResendFilter" value="CHECKED_IN" checked class="accent-emerald-600"><span>เฉพาะผู้เช็กชื่อเข้าอบรมจริง (CHECKED_IN — แนะนำ)</span></label>
        <label class="inline-flex items-center gap-1.5 cursor-pointer font-semibold text-slate-600"><input type="radio" name="ecertResendFilter" value="ALL" class="accent-blue-600"><span>ผู้ลงทะเบียนทั้งหมดที่มีอีเมล</span></label>
      </div>
      <div id="ecertResendPreviewBox" class="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">กำลังโหลดข้อมูลความพร้อมจากระบบกลาง...</div>
      <div class="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 space-y-2.5">
        <div class="text-xs font-extrabold text-amber-900 flex items-center gap-1.5"><i class="fa-solid fa-flask text-amber-600"></i><span>2. ทดสอบส่งเข้าอีเมลแอดมินก่อน 1 ฉบับ (แนะนำให้ตรวจลายเซ็นก่อนส่งจริง)</span></div>
        <div class="flex flex-col sm:flex-row gap-2">
          <input type="email" id="ecertResendTestEmailInput" placeholder="ระบุอีเมลของท่านเพื่อรับฉบับทดสอบ เช่น admin@twp.co.th" class="flex-1 px-3 py-2 text-xs border border-amber-300 rounded-xl bg-white text-slate-800">
          <button type="button" id="ecertResendTestBtn" class="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl cursor-pointer flex items-center justify-center gap-1.5 shrink-0"><i class="fa-solid fa-envelope-open-text"></i><span>ส่งเมลทดสอบ 1 ฉบับ</span></button>
        </div>
        <div id="ecertResendTestStatus" class="text-[11px] text-amber-800 hidden"></div>
      </div>
      <div id="ecertResendProgressWrap" class="hidden rounded-2xl border border-blue-200 bg-blue-50 p-4 space-y-2">
        <div class="flex items-center justify-between text-xs font-bold text-blue-900"><span id="ecertResendProgressLabel">กำลังจัดส่ง...</span><span id="ecertResendProgressPct">0%</span></div>
        <div class="w-full h-2.5 bg-blue-200 rounded-full overflow-hidden"><div id="ecertResendProgressBar" class="h-full bg-emerald-600 transition-all duration-300" style="width:0%"></div></div>
      </div>
      <div id="ecertResendResultWrap" class="hidden space-y-2">
        <div class="flex items-center justify-between">
          <h4 class="text-xs font-extrabold text-slate-800">ผลการส่งรายบุคคล</h4>
          <button type="button" id="ecertResendCsvBtn" class="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold rounded-lg border border-slate-300 cursor-pointer"><i class="fa-solid fa-file-csv text-emerald-600 mr-1"></i>ดาวน์โหลดผลส่ง CSV</button>
        </div>
        <div class="max-h-48 overflow-y-auto border border-slate-200 rounded-xl">
          <table class="w-full text-[11px] text-left border-collapse">
            <thead class="bg-slate-100 text-slate-700 font-bold sticky top-0"><tr><th class="p-2">#</th><th class="p-2">ชื่อ-สกุล</th><th class="p-2">อีเมล</th><th class="p-2">สถานะ</th></tr></thead>
            <tbody id="ecertResendResultBody" class="divide-y divide-slate-100"></tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div id="ecertResendFooterHint" class="text-[11px] text-slate-500">ระบบป้องกันการส่งซ้ำอัตโนมัติ (ข้ามรายชื่อที่ส่งซ้ำไปแล้วใน ECert_Dispatch_Logs)</div>
      <div class="flex items-center gap-2 justify-end">
        <button type="button" id="ecertResendCancelBtn" class="px-4 py-2 text-xs font-bold text-slate-600 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 cursor-pointer">ปิด</button>
        <button type="button" id="ecertResendSendBtn" disabled class="px-5 py-2 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-xl shadow-sm cursor-pointer flex items-center gap-1.5"><i class="fa-solid fa-paper-plane"></i><span id="ecertResendSendBtnText">จัดส่ง e-Certificate ฉบับสมบูรณ์</span></button>
      </div>
    </div>
  </div>
</div>`;
    document.body.appendChild(wrapper.firstElementChild);
    bindModalEvents();
  }

  function bindModalEvents() {
    document.getElementById('ecertResendCloseBtn').addEventListener('click', closeModal);
    document.getElementById('ecertResendCancelBtn').addEventListener('click', closeModal);
    document.getElementById('ecertResendRefreshBtn').addEventListener('click', function () {
      loadPreview();
    });
    document.getElementById('ecertResendEventSelect').addEventListener('change', function (e) {
      state.eventId = e.target.value;
      loadPreview();
    });
    document.querySelectorAll('input[name="ecertResendFilter"]').forEach(function (radio) {
      radio.addEventListener('change', function (e) {
        state.checkedInOnly = (e.target.value === 'CHECKED_IN');
        loadPreview();
      });
    });
    document.getElementById('ecertResendTestBtn').addEventListener('click', sendTestPreview);
    document.getElementById('ecertResendSendBtn').addEventListener('click', runBatchResend);
    document.getElementById('ecertResendCsvBtn').addEventListener('click', exportResultsCsv);
  }

  function populateEventDropdown(preferredId) {
    const sel = document.getElementById('ecertResendEventSelect');
    if (!sel) return;
    const reqs = (global.AppState && Array.isArray(global.AppState.requests)) ? global.AppState.requests : [];
    const options = reqs.map(function (r) {
      const id = String(r.eventId || '').trim();
      const label = `${id} • ${r.schoolName || r.courseTopic || 'โครงการอบรม'}`;
      return `<option value="${escHtml(id)}">${escHtml(label)}</option>`;
    });
    if (preferredId && !reqs.some(function (r) { return String(r.eventId || '').trim() === preferredId; })) {
      options.unshift(`<option value="${escHtml(preferredId)}">${escHtml(preferredId)}</option>`);
    }
    sel.innerHTML = options.length ? options.join('') : '<option value="">-- ยังไม่มีโครงการในระบบ --</option>';
    if (preferredId) {
      sel.value = preferredId;
    } else if (reqs.some(function (r) { return String(r.eventId || '').trim() === 'EVT-20261120-4918'; })) {
      sel.value = 'EVT-20261120-4918';
    }
    state.eventId = sel.value || '';
  }

  async function loadPreview() {
    const box = document.getElementById('ecertResendPreviewBox');
    const sendBtn = document.getElementById('ecertResendSendBtn');
    const sendTxt = document.getElementById('ecertResendSendBtnText');
    if (!box) return;
    if (!state.eventId) {
      box.innerHTML = '<div class="text-amber-700 font-bold">กรุณาเลือกโครงการก่อนครับ</div>';
      if (sendBtn) sendBtn.disabled = true;
      return;
    }

    box.innerHTML = '<div class="flex items-center gap-2 text-blue-700 font-bold py-3"><i class="fa-solid fa-spinner fa-spin"></i><span>กำลังตรวจสอบลายเซ็นและรายชื่อผู้เข้าอบรมจากระบบกลาง...</span></div>';
    if (sendBtn) sendBtn.disabled = true;

    try {
      const data = await callGas('GET_ECERT_RESEND_PREVIEW', {
        eventId: state.eventId,
        checkedInOnly: state.checkedInOnly
      }, 30000);
      state.previewData = data;
      renderPreviewCard(data);
    } catch (err) {
      state.previewData = null;
      box.innerHTML = `<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-bold">
        <i class="fa-solid fa-triangle-exclamation mr-1"></i>ตรวจสอบข้อมูลไม่สำเร็จ: ${escHtml(err.message || err)}
        <div class="text-[11px] font-normal mt-1 text-rose-700">หากเพิ่งอัปเดตโค้ด กรุณาตรวจสอบว่าได้ Deploy backend_code.gs เป็น New Version แล้วครับ</div>
      </div>`;
      if (sendTxt) sendTxt.textContent = 'จัดส่ง e-Certificate ฉบับสมบูรณ์';
    }
  }

  function renderPreviewCard(data) {
    const box = document.getElementById('ecertResendPreviewBox');
    const sendBtn = document.getElementById('ecertResendSendBtn');
    const sendTxt = document.getElementById('ecertResendSendBtnText');
    const ev = data.event || {};
    const rd = data.readiness || {};
    const st = data.stats || {};
    const spkSigOk = Boolean(rd.hasSpeakerSignature);
    const pending = Number(st.pendingCount) || 0;
    const quota = Number(rd.remainingDailyQuota);

    const spkPreview = ev.speakerSignature
      ? `<img src="${escHtml(ev.speakerSignature)}" alt="ลายเซ็นวิทยากร" class="max-h-12 max-w-[140px] object-contain mx-auto">`
      : '<div class="text-rose-600 font-bold text-[11px] py-2"><i class="fa-solid fa-circle-xmark mr-1"></i>ยังไม่มีรูปลายเซ็นวิทยากร</div>';
    const execPreview = ev.executiveSignature
      ? `<img src="${escHtml(ev.executiveSignature)}" alt="ลายเซ็นผู้บริหาร" class="max-h-12 max-w-[140px] object-contain mx-auto">`
      : '<div class="text-slate-400 text-[11px] py-2">ไม่พบรูปลายเซ็น</div>';

    const guardBanner = spkSigOk
      ? `<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold flex items-center gap-2">
           <i class="fa-solid fa-circle-check text-emerald-600 text-base"></i>
           <span>ลายเซ็นวิทยากรและผู้บริหารพร้อมสมบูรณ์ 100% พร้อมจัดส่งได้ทันที</span>
         </div>`
      : `<div class="p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 space-y-2">
           <div class="font-extrabold flex items-center gap-1.5">
             <i class="fa-solid fa-shield-halved text-rose-600"></i>
             <span>ระงับการส่งอัตโนมัติ: โครงการนี้ยังไม่มีรูปลายเซ็นวิทยากรบนระบบกลาง</span>
           </div>
           <div class="text-[11px] text-rose-800">กรุณาบันทึกรูปลายเซ็นและชื่อจริงของวิทยากรใน Signature Studio ก่อน แล้วกลับมากด "ตรวจสอบความพร้อม" อีกครั้งครับ</div>
           <button type="button" id="ecertResendGoSigBtn" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold cursor-pointer">
             <i class="fa-solid fa-signature mr-1"></i>กลับไปเพิ่มลายเซ็นใน Signature Studio
           </button>
         </div>`;

    box.innerHTML = `
      <div class="space-y-3">
        ${guardBanner}
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="border border-slate-200 rounded-xl p-3 text-center bg-slate-50/70">
            <div class="text-[10px] font-bold uppercase text-slate-400 mb-1">ลายเซ็นวิทยากรที่จะส่งในอีเมล</div>
            <div class="h-14 flex items-center justify-center bg-white rounded-lg border border-slate-200 px-2">${spkPreview}</div>
            <div class="font-bold text-slate-800 mt-1.5">${escHtml(ev.speakerName || '(ยังไม่ระบุชื่อวิทยากร)')}</div>
            <div class="text-[10px] text-slate-500">${escHtml(ev.speakerRole || 'วิทยากรประจำหลักสูตร')}</div>
          </div>
          <div class="border border-slate-200 rounded-xl p-3 text-center bg-slate-50/70">
            <div class="text-[10px] font-bold uppercase text-slate-400 mb-1">ลายเซ็นผู้บริหารที่จะส่งในอีเมล</div>
            <div class="h-14 flex items-center justify-center bg-white rounded-lg border border-slate-200 px-2">${execPreview}</div>
            <div class="font-bold text-slate-800 mt-1.5">( ${escHtml(ev.executiveName || 'คุณอินทิรา บุนนาค')} )</div>
            <div class="text-[10px] text-slate-500">${escHtml(ev.executiveRole || 'กรรมการผู้จัดการ')}</div>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <div class="text-[10px] text-emerald-700 font-bold">เช็กชื่อเข้าอบรมจริง</div>
            <div class="text-lg font-black text-emerald-900">${fmtNum(st.checkedInWithEmail)}</div>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
            <div class="text-[10px] text-slate-600 font-bold">ลงทะเบียนทั้งหมด</div>
            <div class="text-lg font-black text-slate-800">${fmtNum(st.totalRegistered)}</div>
          </div>
          <div class="p-2.5 rounded-xl bg-blue-50 border border-blue-200">
            <div class="text-[10px] text-blue-700 font-bold">รอจัดส่งซ้ำรอบนี้</div>
            <div class="text-lg font-black text-blue-900">${fmtNum(pending)}</div>
          </div>
          <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
            <div class="text-[10px] text-amber-800 font-bold">โควต้าเมลคงเหลือวันนี้</div>
            <div class="text-lg font-black text-amber-900">${quota >= 0 ? fmtNum(quota) : '-'}</div>
          </div>
        </div>
      </div>`;

    const goSigBtn = document.getElementById('ecertResendGoSigBtn');
    if (goSigBtn) {
      goSigBtn.addEventListener('click', function () {
        closeModal();
        if (typeof global.openSignatureStudioModal === 'function') {
          global.openSignatureStudioModal(state.eventId);
        }
      });
    }

    const canSend = spkSigOk && pending > 0 && (quota < 0 || quota > 0);
    if (sendBtn) sendBtn.disabled = !canSend;
    if (sendTxt) {
      sendTxt.textContent = pending > 0
        ? `จัดส่งฉบับสมบูรณ์ให้ ${fmtNum(pending)} ท่าน (${state.checkedInOnly ? 'เช็กชื่อจริง' : 'ทั้งหมด'})`
        : 'จัดส่งครบทุกท่านในกลุ่มเป้าหมายแล้ว';
    }
  }

  async function sendTestPreview() {
    const emailInput = document.getElementById('ecertResendTestEmailInput');
    const statusEl = document.getElementById('ecertResendTestStatus');
    const btn = document.getElementById('ecertResendTestBtn');
    const testEmail = (emailInput && emailInput.value || '').trim();
    if (!testEmail || !testEmail.includes('@')) {
      alert('กรุณาระบุอีเมลที่ถูกต้องสำหรับรับฉบับทดสอบครับ');
      if (emailInput) emailInput.focus();
      return;
    }
    if (state.isBusy) return;
    state.isBusy = true;
    btn.disabled = true;
    statusEl.classList.remove('hidden');
    statusEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>กำลังส่งอีเมลทดสอบ 1 ฉบับ...';
    try {
      const res = await callGas('RESEND_EVENT_ECERTIFICATES', {
        eventId: state.eventId,
        checkedInOnly: state.checkedInOnly,
        testEmail: testEmail,
        operatorName: getOperatorName()
      }, 35000);
      statusEl.innerHTML = `<span class="text-emerald-700 font-bold"><i class="fa-solid fa-circle-check mr-1"></i>ส่งฉบับทดสอบไปที่ ${escHtml(testEmail)} สำเร็จแล้ว! (ลายเซ็นวิทยากร: ${res.hasSpeakerSignature ? 'แสดงครบ' : 'ยังว่าง'}) กรุณาเปิดตรวจในกล่องจดหมายครับ</span>`;
    } catch (err) {
      statusEl.innerHTML = `<span class="text-rose-700 font-bold"><i class="fa-solid fa-triangle-exclamation mr-1"></i>ส่งทดสอบไม่สำเร็จ: ${escHtml(err.message || err)}</span>`;
    } finally {
      state.isBusy = false;
      btn.disabled = false;
    }
  }

  async function runBatchResend() {
    if (state.isBusy || !state.previewData) return;
    const pending = Number(state.previewData.stats && state.previewData.stats.pendingCount) || 0;
    if (pending <= 0) {
      alert('ไม่มีรายชื่อรอจัดส่งในกลุ่มเป้าหมายนี้ครับ');
      return;
    }
    const modeLabel = state.checkedInOnly ? 'เฉพาะผู้เช็กชื่อเข้าอบรมจริง (CHECKED_IN)' : 'ผู้ลงทะเบียนทั้งหมดที่มีอีเมล';
    if (!confirm(`ยืนยันจัดส่ง e-Certificate ฉบับสมบูรณ์ (อัปเดตลายเซ็นแล้ว)\nโครงการ: ${state.eventId}\nกลุ่มเป้าหมาย: ${modeLabel}\nจำนวน: ${fmtNum(pending)} ท่าน\n\nกด "ตกลง" เพื่อเริ่มส่งทันที`)) {
      return;
    }

    state.isBusy = true;
    state.dispatchResults = [];
    const sendBtn = document.getElementById('ecertResendSendBtn');
    const progWrap = document.getElementById('ecertResendProgressWrap');
    const progBar = document.getElementById('ecertResendProgressBar');
    const progLabel = document.getElementById('ecertResendProgressLabel');
    const progPct = document.getElementById('ecertResendProgressPct');
    const resWrap = document.getElementById('ecertResendResultWrap');
    const resBody = document.getElementById('ecertResendResultBody');

    sendBtn.disabled = true;
    progWrap.classList.remove('hidden');
    resWrap.classList.remove('hidden');
    resBody.innerHTML = '';

    const batchId = 'RESEND-' + Date.now();
    let totalSent = 0;
    let totalFailed = 0;
    let safetyLoop = 0;

    try {
      while (safetyLoop < 15) {
        safetyLoop++;
        const doneSoFar = totalSent + totalFailed;
        const pctBefore = Math.min(95, Math.round((doneSoFar / Math.max(1, pending)) * 100));
        progBar.style.width = pctBefore + '%';
        progPct.textContent = pctBefore + '%';
        progLabel.textContent = `กำลังจัดส่งรอบที่ ${safetyLoop} (ดำเนินการแล้ว ${fmtNum(doneSoFar)} / ${fmtNum(pending)} ท่าน)...`;

        const chunk = await callGas('RESEND_EVENT_ECERTIFICATES', {
          eventId: state.eventId,
          checkedInOnly: state.checkedInOnly,
          limit: 20,
          batchId: batchId,
          operatorName: getOperatorName()
        }, 55000);

        totalSent += Number(chunk.sentCount) || 0;
        totalFailed += Number(chunk.failedCount) || 0;
        if (Array.isArray(chunk.results)) {
          state.dispatchResults = state.dispatchResults.concat(chunk.results);
          renderResultsTable();
        }
        if (!chunk.remainingPending || chunk.remainingPending <= 0 || !chunk.processedInChunk) {
          break;
        }
      }
      progBar.style.width = '100%';
      progPct.textContent = '100%';
      progLabel.textContent = `จัดส่งเสร็จสมบูรณ์! สำเร็จ ${fmtNum(totalSent)} ท่าน • ล้มเหลว ${fmtNum(totalFailed)} ท่าน`;
      await loadPreview();
    } catch (err) {
      progLabel.textContent = `หยุดชั่วคราวระหว่างส่ง: ${err.message || err} (ส่งสำเร็จแล้ว ${fmtNum(totalSent)} ท่าน — กดส่งต่อได้โดยไม่ส่งซ้ำ)`;
    } finally {
      state.isBusy = false;
    }
  }

  function renderResultsTable() {
    const tbody = document.getElementById('ecertResendResultBody');
    if (!tbody) return;
    tbody.innerHTML = state.dispatchResults.map(function (r, idx) {
      const ok = r.status === 'SENT';
      const badge = ok
        ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">ส่งสำเร็จ</span>'
        : `<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold" title="${escHtml(r.error || '')}">ล้มเหลว</span>`;
      return `<tr>
        <td class="p-2 text-slate-500">${idx + 1}</td>
        <td class="p-2 font-semibold text-slate-800">${escHtml(r.nameTh)}</td>
        <td class="p-2 font-mono text-slate-600">${escHtml(r.email)}</td>
        <td class="p-2">${badge}</td>
      </tr>`;
    }).join('');
  }

  function exportResultsCsv() {
    if (!state.dispatchResults.length) return;
    const header = ['ลำดับ', 'รหัสลงทะเบียน', 'ชื่อ-สกุล', 'อีเมล', 'เลขที่วุฒิบัตร', 'สถานะ', 'หมายเหตุ'];
    const rows = state.dispatchResults.map(function (r, i) {
      return [i + 1, r.regId || '', r.nameTh || '', r.email || '', r.certId || '', r.status || '', r.error || '']
        .map(function (cell) { return '"' + String(cell).replace(/"/g, '""') + '"'; }).join(',');
    });
    const csv = '\uFEFF' + header.join(',') + '\r\n' + rows.join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ECert_Resend_${state.eventId || 'Event'}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function openModal(eventId) {
    ensureModalExists();
    const modal = document.getElementById('ecertResendModal');
    if (modal) modal.classList.remove('hidden');
    state.checkedInOnly = true;
    const checkedInRadio = document.querySelector('input[name="ecertResendFilter"][value="CHECKED_IN"]');
    if (checkedInRadio) checkedInRadio.checked = true;
    populateEventDropdown(eventId);
    loadPreview();
  }

  function closeModal() {
    const modal = document.getElementById('ecertResendModal');
    if (modal) modal.classList.add('hidden');
  }

  global.TWPECertResendManager = {
    version: MODULE_VERSION,
    openModal: openModal,
    closeModal: closeModal,
    reloadPreview: loadPreview
  };
  global.openECertResendModal = openModal;
})(window);
