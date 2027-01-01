/**
 * TWP Shared Security, Session Token, Semver Compare, Sync Reminder & PDPA Guard (v1.22.97)
 * Strict Module-First (<= 280 lines):
 *  - SSOT Session Token helper (twp_session_token_v1) for Server-Side RBAC
 *  - Numeric Semver Comparator ([SEMVER-COMPARE]: remote > local, never !==)
 *  - Sync Reminder Popup ([SYNC-REMINDER-POPUP]: zero popup when synced, triggers on online/fail/logout/overdue)
 *  - PDPA Privacy Notice Badge + Modal + 13-digit National ID input guard ([PDPA-UI-MINIMIZE])
 *  - Automatic Accessible Show/Hide Password Eye Toggle (👁️) for all password inputs
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.97';
  const RELEASE_DATE = '2027-01-01';
  const TOKEN_KEY = 'twp_session_token_v1';
  const PDPA_WARNING_TEXT = 'ระบบไม่มีนโยบายขอเลขบัตรประชาชนหรือเลขบัญชีธนาคาร กรุณาอย่ากรอกข้อมูลดังกล่าวลงในระบบ';

  function escapeHtml(val) {
    return String(val == null ? '' : val)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // [SEMVER-COMPARE]: strictly numeric remote > local (never !==)
  function parseSemverParts(v) {
    const m = String(v || '').trim().replace(/^v/i, '').match(/^(\d+)\.(\d+)\.(\d+)/);
    return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [0, 0, 0];
  }

  function isRemoteVersionNewer(remoteVer, localVer) {
    const r = parseSemverParts(remoteVer);
    const l = parseSemverParts(localVer || VERSION);
    for (let i = 0; i < 3; i++) {
      if (r[i] > l[i]) return true;
      if (r[i] < l[i]) return false;
    }
    return false;
  }

  function getSessionToken() {
    try { return String(localStorage.getItem(TOKEN_KEY) || '').trim(); }
    catch (err) { console.warn('[SecurityGuard] token read skipped:', err && err.message); return ''; }
  }

  function setSessionToken(token) {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, String(token).trim());
      else localStorage.removeItem(TOKEN_KEY);
    } catch (err) { console.warn('[SecurityGuard] token write skipped:', err && err.message); }
  }

  function clearSessionToken() { setSessionToken(''); }

  // ------------------- PDPA PRIVACY NOTICE MODAL -------------------
  function ensurePdpaModal() {
    if (document.getElementById('twpPdpaNoticeModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'twpPdpaNoticeModal';
    wrap.className = 'hidden fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 no-print';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'twpPdpaModalTitle');
    wrap.innerHTML =
      '<div class="bg-white rounded-3xl max-w-lg w-full p-5 sm:p-6 shadow-2xl border border-slate-200 space-y-4 text-slate-800">' +
        '<div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">' +
          '<div class="flex items-center gap-2.5">' +
            '<div class="w-10 h-10 rounded-2xl bg-blue-50 text-[#08539E] flex items-center justify-center text-lg shrink-0"><i class="fa-solid fa-shield-halved"></i></div>' +
            '<div><h3 id="twpPdpaModalTitle" class="text-sm sm:text-base font-bold text-slate-900">นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA Privacy Notice)</h3><p class="text-[11px] text-slate-500">บริษัท พีดูเอ็ด จำกัด / สำนักพิมพ์ไทยวัฒนาพานิช • v' + VERSION + ' (' + RELEASE_DATE + ')</p></div>' +
          '</div>' +
          '<button type="button" aria-label="ปิดหน้าต่างนโยบาย PDPA" onclick="TWPSecurityGuard.closePdpaModal()" class="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>' +
        '</div>' +
        '<div class="text-xs leading-relaxed space-y-2.5 text-slate-700">' +
          '<p><strong>1. ข้อมูลที่จัดเก็บ:</strong> เฉพาะข้อมูลที่จำเป็นต่อการจัดอบรม (ชื่อ-สกุล, สถานศึกษา, อีเมล, หมายเลขโทรศัพท์) เพื่อยืนยันสิทธิ์เช็กชื่อ ออกวุฒิบัตร e-Certificate และประเมินผลคุณภาพหลักสูตร</p>' +
          '<p><strong>2. ความปลอดภัยในการจัดเก็บ:</strong> ข้อมูลถูกจัดเก็บใน Google Workspace แบบจำกัดสิทธิ์ (Restricted) เข้าถึงได้เฉพาะเจ้าหน้าที่ผู้รับผิดชอบ ไม่เปิดเผยหรือจำหน่ายแก่บุคคลภายนอก</p>' +
          '<p><strong>3. สิทธิของเจ้าของข้อมูล:</strong> ท่านสามารถติดต่อผู้ดูแลระบบ (Admin/DPO) เพื่อขอตรวจสอบ แก้ไข หรือลบข้อมูลส่วนบุคคลได้ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562</p>' +
          '<div class="p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 font-semibold"><i class="fa-solid fa-triangle-exclamation text-amber-600 mr-1.5"></i>' + PDPA_WARNING_TEXT + '</div>' +
        '</div>' +
        '<div class="flex justify-end pt-1"><button type="button" onclick="TWPSecurityGuard.closePdpaModal()" class="min-h-[44px] px-5 py-2 bg-[#08539E] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer">รับทราบและปิดหน้าต่าง</button></div>' +
      '</div>';
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closePdpaModal(); });
    document.body.appendChild(wrap);
  }

  function openPdpaModal() { ensurePdpaModal(); const m = document.getElementById('twpPdpaNoticeModal'); if (m) m.classList.remove('hidden'); }
  function closePdpaModal() { const m = document.getElementById('twpPdpaNoticeModal'); if (m) m.classList.add('hidden'); }

  // ------------------- [SYNC-REMINDER-POPUP] ENGINE -------------------
  const syncState = { dirty: false, pendingCount: 0, lastError: '', syncCallback: null, overdueTimer: null };

  function ensureSyncModal() {
    if (document.getElementById('twpSyncReminderModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'twpSyncReminderModal';
    wrap.className = 'hidden fixed inset-0 z-[9998] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 no-print';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'twpSyncModalTitle');
    wrap.innerHTML =
      '<div class="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 shadow-2xl border-2 border-amber-300 space-y-4 text-slate-800">' +
        '<div class="flex items-start gap-3">' +
          '<div class="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center text-lg shrink-0"><i class="fa-solid fa-cloud-arrow-up"></i></div>' +
          '<div><h3 id="twpSyncModalTitle" class="text-sm sm:text-base font-bold text-slate-900">มีข้อมูลที่ยังไม่ได้ซิงค์เข้าสู่ระบบกลาง</h3><p id="twpSyncModalMsg" class="text-xs text-slate-600 mt-1 leading-relaxed">ข้อมูลฉบับร่างถูกสำรองไว้ในเครื่องชั่วคราว กรุณากดซิงค์ก่อนปิดหน้าต่างหรือออกจากระบบ</p></div>' +
        '</div>' +
        '<div class="flex flex-wrap justify-end gap-2 pt-1">' +
          '<button type="button" onclick="TWPSyncReminder.close()" class="min-h-[44px] px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer">ซิงค์ภายหลัง</button>' +
          '<button type="button" id="twpBtnSyncNow" onclick="TWPSyncReminder.triggerSyncNow()" class="min-h-[44px] px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"><i class="fa-solid fa-arrows-rotate mr-1.5"></i>บันทึกและซิงค์เข้าสู่ระบบตอนนี้</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
  }

  function showSyncReminder(reason) {
    if (!syncState.dirty && syncState.pendingCount <= 0 && !reason) return;
    ensureSyncModal();
    const msgEl = document.getElementById('twpSyncModalMsg');
    if (msgEl) {
      msgEl.textContent = reason || ('พบข้อมูลค้างรอซิงค์ ' + Math.max(1, syncState.pendingCount) + ' รายการ — ข้อมูลถูกสำรองไว้ในเครื่องชั่วคราว กรุณากดซิงค์เข้าสู่ระบบกลางตอนนี้');
    }
    const m = document.getElementById('twpSyncReminderModal');
    if (m) m.classList.remove('hidden');
  }

  function closeSyncReminder() { const m = document.getElementById('twpSyncReminderModal'); if (m) m.classList.add('hidden'); }

  function setDirtyState(isDirty, pendingCount, onSyncFn) {
    syncState.dirty = Boolean(isDirty);
    syncState.pendingCount = Number(pendingCount) || (syncState.dirty ? 1 : 0);
    if (typeof onSyncFn === 'function') syncState.syncCallback = onSyncFn;
    clearTimeout(syncState.overdueTimer);
    if (syncState.dirty || syncState.pendingCount > 0) {
      syncState.overdueTimer = setTimeout(function () {
        if (syncState.dirty || syncState.pendingCount > 0) {
          showSyncReminder('มีข้อมูลที่แก้ไขค้างไว้เกิน 8 นาทีและยังไม่ถูกซิงค์เข้าสู่ระบบกลาง กรุณากดซิงค์เพื่อป้องกันข้อมูลตกหล่น');
        }
      }, 480000);
    } else {
      closeSyncReminder();
    }
  }

  async function triggerSyncNow() {
    const btn = document.getElementById('twpBtnSyncNow');
    if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1.5"></i>กำลังซิงค์...'; }
    try {
      if (typeof syncState.syncCallback === 'function') await syncState.syncCallback();
      else if (typeof global.fetchInitialData === 'function') await global.fetchInitialData(false);
      setDirtyState(false, 0);
    } catch (err) {
      console.warn('[SyncReminder] sync retry error:', err && err.message);
    } finally {
      if (btn) { btn.disabled = false; btn.innerHTML = '<i class="fa-solid fa-arrows-rotate mr-1.5"></i>บันทึกและซิงค์เข้าสู่ระบบตอนนี้'; }
    }
  }

  function injectPdpaFooterBadge() {
    if (document.getElementById('twpPdpaBadgeBar')) return;
    const bar = document.createElement('div');
    bar.id = 'twpPdpaBadgeBar';
    bar.className = 'no-print w-full bg-slate-50 border-t border-slate-200 py-2.5 px-4 text-center text-[11px] text-slate-600 flex flex-wrap items-center justify-center gap-2';
    bar.innerHTML =
      '<span><i class="fa-solid fa-shield-halved text-emerald-600 mr-1"></i>คุ้มครองข้อมูลส่วนบุคคล (PDPA) • ระบบไม่มีนโยบายขอเลขบัตรประชาชนหรือเลขบัญชีธนาคาร</span>' +
      '<button type="button" aria-label="นโยบายคุ้มครองข้อมูลส่วนบุคคล PDPA" onclick="TWPSecurityGuard.openPdpaModal()" class="min-h-[36px] text-[#08539E] hover:underline font-bold cursor-pointer px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200">🔒 นโยบาย PDPA</button>' +
      '<button type="button" aria-label="เปิดคู่มือการใช้งานระบบ" onclick="window.TWPUserManual && TWPUserManual.open()" class="min-h-[36px] text-emerald-800 hover:bg-emerald-100 font-bold cursor-pointer px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200">❓ คู่มือการใช้งาน</button>' +
      '<span class="font-mono text-[10px] text-slate-500">v' + VERSION + ' (' + RELEASE_DATE + ')</span>';
    document.body.appendChild(bar);
  }

  function attachSensitiveInputGuard() {
    document.addEventListener('change', function (e) {
      const el = e.target;
      if (!el || (el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA')) return;
      if (el.type === 'password' || el.type === 'hidden' || el.type === 'number' || el.type === 'date') return;
      const digitsOnly = String(el.value || '').replace(/[\s-]/g, '');
      if (/^\d{13}$/.test(digitsOnly) && !/event|evt|reg|tel|phone/i.test(el.id + ' ' + el.name)) {
        el.value = '';
        if (typeof global.showToast === 'function') global.showToast({ variant: 'warning', title: 'แจ้งเตือน PDPA', message: PDPA_WARNING_TEXT, duration: 5500 });
        else if (typeof global.showAlert === 'function') global.showAlert(PDPA_WARNING_TEXT, 'warning');
      }
    }, true);
  }

  function attachPasswordEyeToggles(root) {
    const scope = root || document;
    const inputs = scope.querySelectorAll('input[type="password"]');
    inputs.forEach(function (inp) {
      if (inp.dataset.twpEyeBound === '1') return;
      const parent = inp.parentElement;
      if (!parent) return;
      if (parent.querySelector('[onclick*="togglePasswordVisibility"], [data-twp-eye-btn="1"]')) {
        inp.dataset.twpEyeBound = '1';
        return;
      }
      inp.dataset.twpEyeBound = '1';
      let host = parent;
      if (global.getComputedStyle(parent).position === 'static') {
        const wrap = document.createElement('div');
        wrap.className = 'relative w-full';
        parent.insertBefore(wrap, inp);
        wrap.appendChild(inp);
        host = wrap;
      }
      inp.style.paddingRight = '2.85rem';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('data-twp-eye-btn', '1');
      btn.setAttribute('aria-label', 'แสดงรหัสผ่าน');
      btn.title = 'แสดง/ซ่อนรหัสผ่าน';
      btn.className = 'absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-slate-500 hover:text-[#08539E] hover:bg-slate-100/80 transition cursor-pointer';
      btn.innerHTML = '<i class="fa-solid fa-eye text-sm"></i>';
      btn.addEventListener('click', function () {
        const showing = inp.type === 'text';
        inp.type = showing ? 'password' : 'text';
        btn.setAttribute('aria-label', showing ? 'แสดงรหัสผ่าน' : 'ซ่อนรหัสผ่าน');
        btn.innerHTML = showing ? '<i class="fa-solid fa-eye text-sm"></i>' : '<i class="fa-solid fa-eye-slash text-sm text-[#08539E]"></i>';
        inp.focus();
      });
      host.appendChild(btn);
      if (inp.form && !inp.form.dataset.twpEyeMaskForm) {
        inp.form.dataset.twpEyeMaskForm = '1';
        inp.form.addEventListener('submit', function () {
          inp.form.querySelectorAll('input[data-twp-eye-bound="1"]').forEach(function (el) { el.type = 'password'; });
        });
      }
    });
  }

  function init() {
    injectPdpaFooterBadge();
    attachSensitiveInputGuard();
    attachPasswordEyeToggles(document);
    document.addEventListener('focusin', function (e) {
      if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'password') attachPasswordEyeToggles(e.target.parentElement);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePdpaModal(); closeSyncReminder(); } });
    global.addEventListener('online', function () {
      if (syncState.dirty || syncState.pendingCount > 0) showSyncReminder('เชื่อมต่ออินเทอร์เน็ตกลับมาแล้ว — พบข้อมูลที่รอซิงค์เข้าสู่ระบบกลาง กรุณากดซิงค์ตอนนี้');
    });
  }

  global.TWPSecurityGuard = {
    VERSION, RELEASE_DATE, escapeHtml, isRemoteVersionNewer,
    getSessionToken, setSessionToken, clearSessionToken, openPdpaModal, closePdpaModal, attachPasswordEyeToggles
  };
  global.TWPSyncReminder = {
    showSyncReminder, close: closeSyncReminder, setDirtyState, triggerSyncNow,
    markDirty: function (reason, onSyncFn) { setDirtyState(true, Math.max(1, syncState.pendingCount), onSyncFn); if (reason) syncState.lastError = reason; },
    markSynced: function () { setDirtyState(false, 0); },
    notifyFailure: function (msg) { setDirtyState(true, Math.max(1, syncState.pendingCount)); showSyncReminder(msg || 'ส่งข้อมูลไม่สำเร็จ กรุณากดซิงค์ใหม่อีกครั้ง'); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
