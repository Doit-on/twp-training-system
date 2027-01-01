/**
 * TWP Training System — Corporate Slate Theme Manager & XSS-Safe RD Toast Stack
 * Master Standard v2.2.11 | Version: v1.22.97 (2027-01-01)
 * - Light/Dark Mode persistence (`twp_ui_theme_mode`) with `data-theme="corporate-slate"`
 * - Standard XSS-safe `window.showToast(opts)` (.textContent only, max 4 cards, Esc close, >= 44px touch)
 * - Seamless drop-in upgrade for legacy `window.showAlert(msg, type)` across all views
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.97';
  const THEME_STORAGE_KEY = 'twp_ui_theme_mode';
  const THEME_PRESET = 'corporate-slate';
  const MAX_TOASTS = 4;

  function readSavedMode() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (err) {
      console.warn('[TWPThemeManager] storage read skipped:', err && err.message);
    }
    return 'light';
  }

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    const root = document.documentElement;
    root.setAttribute('data-theme', THEME_PRESET);
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch (err) {
      console.warn('[TWPThemeManager] storage write skipped:', err && err.message);
    }
    syncToggleButtons(isDark);
    return isDark ? 'dark' : 'light';
  }

  function syncToggleButtons(isDark) {
    const btns = document.querySelectorAll('[data-twp-theme-toggle]');
    btns.forEach(btn => {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('aria-label', isDark ? 'สลับเป็นโหมดสว่าง (Light Mode)' : 'สลับเป็นโหมดกลางคืน (Dark Mode)');
      btn.setAttribute('title', isDark ? 'สลับเป็นโหมดสว่าง (Light Mode)' : 'สลับเป็นโหมดกลางคืน (Dark Mode)');
      const icon = btn.querySelector('i');
      if (icon) {
        icon.className = isDark ? 'fa-solid fa-sun text-amber-400 text-sm' : 'fa-solid fa-moon text-sm';
      }
      const label = btn.querySelector('[data-theme-label]');
      if (label) {
        label.textContent = isDark ? 'สว่าง' : 'มืด';
      }
    });
  }

  function toggleTheme() {
    const isCurrentlyDark = document.documentElement.classList.contains('dark');
    const next = applyTheme(isCurrentlyDark ? 'light' : 'dark');
    showToast({
      type: 'clean-slide',
      variant: 'info',
      title: next === 'dark' ? 'เปิดโหมดกลางคืน (Dark Mode)' : 'เปิดโหมดสว่าง (Light Mode)',
      message: 'เอกสารพิมพ์ A4 และ e-Certificate ยังคงรูปแบบทางการขาว-ดำ',
      duration: 2400
    });
    return next;
  }

  function getToastHost() {
    let host = document.getElementById('rdToastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'rdToastHost';
      host.className = 'rd-toast-host';
      document.body.appendChild(host);
    }
    return host;
  }

  /**
   * Standard RD XSS-Safe Toast API (renders strictly via .textContent)
   * @param {Object} opts
   */
  function showToast(opts) {
    const cfg = opts || {};
    const type = String(cfg.type || 'clean-slide');
    const rawVariant = String(cfg.variant || 'info').toLowerCase();
    const variant = rawVariant === 'error' ? 'danger' : (['success', 'warning', 'danger', 'info'].indexOf(rawVariant) !== -1 ? rawVariant : 'info');
    const title = String(cfg.title || '');
    const message = String(cfg.message || '');
    const duration = typeof cfg.duration === 'number' ? cfg.duration : (variant === 'danger' ? 0 : 3800);
    const onUndo = typeof cfg.onUndo === 'function' ? cfg.onUndo : null;

    const host = getToastHost();
    while (host.children.length >= MAX_TOASTS) {
      host.firstElementChild.remove();
    }

    const el = document.createElement('div');
    el.className = 'rd-toast rd-toast--' + type + ' rd-toast--' + variant;
    el.setAttribute('role', variant === 'danger' ? 'alert' : 'status');
    el.setAttribute('aria-live', variant === 'danger' ? 'assertive' : 'polite');

    const body = document.createElement('div');
    body.className = 'rd-toast__body';
    if (title) {
      const strong = document.createElement('strong');
      strong.textContent = title;
      body.appendChild(strong);
    }
    if (message) {
      const p = document.createElement('p');
      p.textContent = message;
      body.appendChild(p);
    }
    el.appendChild(body);

    let closed = false;
    let timerId = null;
    const dismiss = () => {
      if (closed) return;
      closed = true;
      if (timerId) clearTimeout(timerId);
      el.classList.add('is-leaving');
      setTimeout(() => { if (el.parentNode) el.remove(); }, 180);
    };

    if (type === 'undo-bar' && onUndo) {
      const undoBtn = document.createElement('button');
      undoBtn.type = 'button';
      undoBtn.className = 'rd-toast__undo';
      undoBtn.textContent = 'เลิกทำ';
      undoBtn.addEventListener('click', () => {
        try { onUndo(); } catch (err) { console.error('[RDToast] onUndo error:', err); }
        dismiss();
      });
      el.appendChild(undoBtn);
    }

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'rd-toast__close';
    closeBtn.setAttribute('aria-label', 'ปิดการแจ้งเตือน');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', dismiss);
    el.appendChild(closeBtn);

    el._rdDismiss = dismiss;
    host.appendChild(el);
    if (duration > 0) {
      timerId = setTimeout(dismiss, duration);
    }
    return { dismiss };
  }

  function showAlertBridge(msg, type) {
    const t = String(type || 'info').toLowerCase();
    const variant = t === 'error' ? 'danger' : (t === 'success' || t === 'warning' ? t : 'info');
    const labels = {
      success: 'ดำเนินการสำเร็จ',
      warning: 'แจ้งเตือน',
      danger: 'เกิดข้อผิดพลาด',
      info: 'ข้อมูลจากระบบ'
    };
    return showToast({
      type: variant === 'danger' ? 'soft-danger' : 'clean-slide',
      variant,
      title: labels[variant],
      message: String(msg == null ? '' : msg),
      duration: variant === 'danger' ? 6500 : 4200
    });
  }

  function bindGlobalKeyEsc() {
    document.addEventListener('keydown', ev => {
      if (ev.key !== 'Escape') return;
      const host = document.getElementById('rdToastHost');
      if (host && host.lastElementChild && typeof host.lastElementChild._rdDismiss === 'function') {
        host.lastElementChild._rdDismiss();
      }
    });
  }

  function init() {
    applyTheme(readSavedMode());
    bindGlobalKeyEsc();
    // Upgrade legacy showAlert cleanly while preserving signature
    global.showAlert = showAlertBridge;
  }

  global.showToast = showToast;
  global.TWPThemeManager = {
    VERSION: MODULE_VERSION,
    PRESET: THEME_PRESET,
    getMode: () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light'),
    apply: applyTheme,
    toggle: toggleTheme,
    showToast
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
