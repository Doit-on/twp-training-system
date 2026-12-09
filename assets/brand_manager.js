/**
 * TWP Brand & Event Motto Manager (v1.22.75)
 * - Global Brand Logo + Default Tagline (System_Settings via Google Drive)
 * - Per-Event Motto + Partner Logo + Banner (Event_Requests Col 48 via Google Drive)
 * - Client-side Canvas Auto-Compression (Zero-Storage-Bloat: never saves Base64 to Sheets)
 * - Role-gated: Team B, Executive, Admin only
 */
(function (global) {
  'use strict';

  const DEFAULT_LOGO_PATH = 'assets/logo.png?v=twpnex2';
  const STORAGE_KEY = 'twp_global_branding_v1';

  function esc(str) { return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function safeUrl(u) { const s = String(u || '').trim(); return (/^https?:\/\//i.test(s) || s.startsWith('assets/')) ? s : ''; }
  function canEditBranding(role) {
    const r = String(role || '').trim().toUpperCase();
    return r === 'ADMIN' || r === 'EXEC' || r === 'EXECUTIVE' || r === 'TEAMB' || r === 'TEAM_B' || r.indexOf('TEAM_B') === 0 || r.indexOf('ADMIN') === 0 || r.indexOf('EXEC') === 0;
  }
  function getActiveUserContext() {
    let u = (global.AppState && global.AppState.currentUser) || null;
    if (!u) { try { u = JSON.parse(localStorage.getItem('twp_current_user') || 'null'); } catch (e) { u = null; } }
    u = u || {};
    return { role: String(u.teamRole || u.team || u.role || (global.AppState && global.AppState.currentRole) || ''), name: String(u.fullName || u.name || u.username || 'ทีมวิชาการ B') };
  }
  function getGasEndpoint() {
    if (typeof global.getActiveGasEndpoint === 'function') return global.getActiveGasEndpoint();
    return (typeof global.gasEndpoint === 'string' && global.gasEndpoint) || (typeof global.DEFAULT_GAS_ENDPOINT === 'string' && global.DEFAULT_GAS_ENDPOINT) || 'https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec';
  }
  function loadCachedGlobalBranding() {
    try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) return JSON.parse(raw); } catch (e) { /* ignore */ }
    return { logoUrl: '', tagline: '' };
  }
  function getEffectiveLogoUrl(gb) {
    const src = gb || (global.AppState && global.AppState.globalBranding) || loadCachedGlobalBranding();
    return safeUrl(src && src.logoUrl) || DEFAULT_LOGO_PATH;
  }

  function applyGlobalBranding(globalBranding) {
    const gb = globalBranding || loadCachedGlobalBranding();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(gb)); } catch (e) { /* ignore */ }
    const logoSrc = safeUrl(gb.logoUrl) || DEFAULT_LOGO_PATH;
    const imgs = document.querySelectorAll('img[data-twp-brand-logo], img[src*="assets/logo.png"]');
    imgs.forEach(img => {
      if (img.getAttribute('data-twp-no-override') === '1') return;
      if (img.getAttribute('src') !== logoSrc) {
        img.onerror = function () {
          if (this.getAttribute('src') !== DEFAULT_LOGO_PATH) {
            this.onerror = null;
            this.src = DEFAULT_LOGO_PATH;
          }
        };
        img.src = logoSrc;
      }
    });
    const tagEls = document.querySelectorAll('[data-twp-brand-tagline]');
    tagEls.forEach(el => {
      const tag = String(gb.tagline || '').trim();
      if (tag) {
        el.textContent = tag;
        el.classList.remove('hidden');
      } else {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
  }

  function renderEventBrandingBanner(containerId, eventBranding, globalBranding, opts) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const eb = eventBranding || {};
    const gb = globalBranding || loadCachedGlobalBranding();
    const theme = (opts && opts.theme) || 'light'; // 'light' | 'dark'
    const motto = String(eb.motto || '').trim() || String(gb.tagline || '').trim();
    const partnerLogo = safeUrl(eb.partnerLogoUrl);
    const partnerName = String(eb.partnerName || '').trim();
    const bannerUrl = safeUrl(eb.bannerUrl);

    if (!motto && !partnerLogo && !bannerUrl) {
      el.innerHTML = '';
      el.classList.add('hidden');
      return;
    }

    const isDark = theme === 'dark';
    const parts = [];
    if (bannerUrl) {
      parts.push(
        '<div class="mb-2.5 overflow-hidden rounded-xl border ' + (isDark ? 'border-white/20' : 'border-slate-200') + '">' +
        '<img src="' + esc(bannerUrl) + '" alt="Event Banner" class="w-full max-h-36 object-cover" onerror="this.parentElement.style.display=\'none\'">' +
        '</div>'
      );
    }
    if (partnerLogo || motto) {
      const boxCls = isDark
        ? 'flex items-center gap-2.5 bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-left'
        : 'flex items-center gap-2.5 bg-blue-50/80 border border-blue-200/80 rounded-xl px-3 py-2 text-left';
      const mottoCls = isDark ? 'text-amber-200 font-semibold text-xs leading-snug' : 'text-[#08539E] font-bold text-xs leading-snug';
      const partnerCls = isDark ? 'text-[10px] text-blue-200 font-medium' : 'text-[10px] text-slate-500 font-semibold';
      parts.push(
        '<div class="' + boxCls + '">' +
        (partnerLogo ? '<img src="' + esc(partnerLogo) + '" alt="' + esc(partnerName || 'Partner Logo') + '" class="h-10 max-w-[96px] w-auto object-contain bg-white rounded-lg p-1 shadow-xs shrink-0" onerror="this.style.display=\'none\'">' : '') +
        '<div class="min-w-0 flex-1">' +
        (partnerName ? '<div class="' + partnerCls + '">ร่วมจัดโดย: ' + esc(partnerName) + '</div>' : '') +
        (motto ? '<div class="' + mottoCls + '">“' + esc(motto) + '”</div>' : '') +
        '</div></div>'
      );
    }
    el.innerHTML = parts.join('');
    el.classList.remove('hidden');
  }

  function buildProjectionBrandingHtml(eventBranding, globalBranding) {
    const eb = eventBranding || {};
    const gb = globalBranding || loadCachedGlobalBranding();
    const mainLogo = getEffectiveLogoUrl(gb);
    const partnerLogo = safeUrl(eb.partnerLogoUrl);
    const partnerName = String(eb.partnerName || '').trim();
    const bannerUrl = safeUrl(eb.bannerUrl);
    const motto = String(eb.motto || '').trim() || String(gb.tagline || '').trim();

    let html = '<div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin-bottom:10px;">' +
      '<img src="' + esc(mainLogo) + '" alt="Logo" style="height:44px;width:auto;object-fit:contain;" onerror="this.src=\'' + DEFAULT_LOGO_PATH + '\'">';
    if (partnerLogo) {
      html += '<span style="color:#cbd5e1;font-weight:700;font-size:18px;">&times;</span>' +
        '<img src="' + esc(partnerLogo) + '" alt="' + esc(partnerName || 'Partner') + '" style="height:44px;max-width:160px;width:auto;object-fit:contain;" onerror="this.style.display=\'none\'">';
    }
    html += '</div>';
    if (bannerUrl) {
      html += '<div style="margin:0 auto 12px;max-width:520px;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">' +
        '<img src="' + esc(bannerUrl) + '" alt="Event Banner" style="width:100%;max-height:130px;object-fit:cover;display:block;" onerror="this.parentElement.style.display=\'none\'">' +
        '</div>';
    }
    if (motto) {
      html += '<div style="display:inline-block;background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;padding:6px 16px;border-radius:9999px;font-weight:700;font-size:15px;margin-bottom:10px;">“' + esc(motto) + '”</div>';
    }
    return html;
  }

  function compressImageFile(file, opts) {
    const maxSide = (opts && opts.maxSide) || 1000;
    const preferPng = Boolean(opts && opts.preferPng);
    return new Promise((resolve, reject) => {
      if (!file || !file.type || !file.type.startsWith('image/')) {
        return reject(new Error('กรุณาเลือกไฟล์รูปภาพ (PNG, JPG หรือ WebP)'));
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('ไฟล์รูปภาพเสียหายหรือไม่รองรับ'));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxSide || h > maxSide) {
            const scale = maxSide / Math.max(w, h);
            w = Math.max(1, Math.round(w * scale));
            h = Math.max(1, Math.round(h * scale));
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          const usePng = preferPng && file.type === 'image/png';
          if (!usePng) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
          }
          ctx.drawImage(img, 0, 0, w, h);
          let dataUrl = usePng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.8);
          if (dataUrl.length > 780000) {
            dataUrl = canvas.toDataURL('image/jpeg', 0.72);
          }
          resolve({ dataUrl, width: w, height: h, kb: Math.round((dataUrl.length * 0.75) / 1024) });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function postGas(action, payload) {
    const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 25000) : null;
    try {
      const resp = await fetch(getGasEndpoint(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, payload }),
        signal: ctrl ? ctrl.signal : undefined
      });
      const json = await resp.json();
      if (!json || json.status !== 'SUCCESS') {
        throw new Error((json && json.message) || 'ระบบคลาวด์ไม่สามารถดำเนินการได้');
      }
      return json.data || {};
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function updatePermissionVisibility() {
    const { role } = getActiveUserContext();
    const allowed = canEditBranding(role);
    ['sideBtn-brandManager', 'qrModalEditBrandBtn'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('hidden', !allowed);
    });
  }

  // Self-contained Branding & Event Motto Modal (injected lazily into index.html)
  const modalState = { tab: 'EVENT', eventId: '', pending: {} };

  function ensureModalDom() {
    if (document.getElementById('twpBrandManagerModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'twpBrandManagerModal';
    wrap.className = 'hidden fixed inset-0 z-[70] bg-slate-900/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4';
    wrap.onclick = (e) => { if (e.target === wrap) closeModal(); };
    wrap.innerHTML =
      '<div class="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">' +
        '<div class="px-5 py-3.5 bg-[#08539E] text-white flex items-center justify-between shrink-0">' +
          '<div class="flex items-center gap-2.5"><i class="fa-solid fa-palette text-amber-300 text-base"></i>' +
          '<div><h3 class="font-bold text-sm leading-tight">จัดการโลโก้ รูปภาพ &amp; คำขวัญงานอบรม</h3>' +
          '<p class="text-[11px] text-blue-200">สิทธิ์เฉพาะทีมวิชาการ B, ผู้บริหาร และ Admin • แสดงผลที่หน้าประเมิน + ลงทะเบียน + จอฉาย QR</p></div></div>' +
          '<button type="button" onclick="TWPBrandManager.closeModal()" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>' +
        '</div>' +
        '<div class="grid grid-cols-2 gap-1 p-1.5 bg-slate-100 border-b border-slate-200 text-xs font-bold shrink-0">' +
          '<button type="button" id="bmTabEvent" onclick="TWPBrandManager.switchTab(\'EVENT\')" class="py-2 rounded-xl bg-white text-[#08539E] shadow-xs cursor-pointer"><i class="fa-solid fa-bullhorn mr-1.5"></i>คำขวัญ &amp; รูปประจำงาน</button>' +
          '<button type="button" id="bmTabGlobal" onclick="TWPBrandManager.switchTab(\'GLOBAL\')" class="py-2 rounded-xl text-slate-600 hover:text-slate-900 cursor-pointer"><i class="fa-solid fa-building mr-1.5"></i>โลโก้หลัก &amp; คำขวัญกลาง</button>' +
        '</div>' +
        '<div class="p-4 sm:p-5 overflow-y-auto space-y-4 text-xs">' +
          '<div id="bmStatusBox" class="hidden rounded-xl p-2.5 text-xs font-semibold"></div>' +
          '<div id="bmPanelEvent" class="space-y-3.5">' +
            '<div><label class="block font-bold text-slate-700 mb-1">เลือกโครงการอบรมที่ต้องการตั้งค่า</label>' +
            '<select id="bmEventSelect" onchange="TWPBrandManager.onSelectEvent(this.value)" class="w-full border border-slate-300 rounded-xl px-3 py-2 bg-white text-xs font-semibold"></select></div>' +
            '<div><label class="block font-bold text-slate-700 mb-1">คำขวัญ / ธีมประจำงานอบรม (Event Motto)</label>' +
            '<input type="text" id="bmEventMotto" maxlength="240" oninput="TWPBrandManager.refreshPreview()" placeholder="เช่น ก้าวข้ามตำรา สู่ห้องเรียน Active Learning ยุคใหม่" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs"></div>' +
            '<div><label class="block font-bold text-slate-700 mb-1">ชื่อหน่วยงานร่วมจัด / พาร์ทเนอร์ (ไม่บังคับ)</label>' +
            '<input type="text" id="bmPartnerName" maxlength="120" oninput="TWPBrandManager.refreshPreview()" placeholder="เช่น สพม.เชียงราย หรือ National Geographic Learning" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs"></div>' +
            '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
              '<div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">' +
                '<div class="font-bold text-slate-700">โลโก้หน่วยงานร่วม (PNG/JPG)</div>' +
                '<input type="file" id="bmPartnerLogoFile" accept="image/png,image/jpeg,image/webp" onchange="TWPBrandManager.handleFilePick(this, \'partnerLogo\')" class="w-full text-[11px]">' +
                '<div class="flex items-center justify-between"><span id="bmPartnerLogoInfo" class="text-[10px] text-slate-500 truncate">ยังไม่ได้เลือกรูป</span>' +
                '<button type="button" onclick="TWPBrandManager.clearSlot(\'partnerLogo\')" class="text-[10px] text-rose-600 hover:underline cursor-pointer">ล้างรูป</button></div>' +
              '</div>' +
              '<div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">' +
                '<div class="font-bold text-slate-700">ภาพแบนเนอร์หัวงาน (แนวนอน)</div>' +
                '<input type="file" id="bmBannerFile" accept="image/png,image/jpeg,image/webp" onchange="TWPBrandManager.handleFilePick(this, \'banner\')" class="w-full text-[11px]">' +
                '<div class="flex items-center justify-between"><span id="bmBannerInfo" class="text-[10px] text-slate-500 truncate">ยังไม่ได้เลือกรูป</span>' +
                '<button type="button" onclick="TWPBrandManager.clearSlot(\'banner\')" class="text-[10px] text-rose-600 hover:underline cursor-pointer">ล้างรูป</button></div>' +
              '</div>' +
            '</div>' +
            '<div class="p-3 rounded-xl border border-blue-200 bg-white space-y-1.5">' +
              '<div class="text-[10px] font-bold text-slate-400 uppercase">ตัวอย่างการแสดงผลบนหน้าประเมิน / ลงทะเบียน / จอฉาย QR</div>' +
              '<div id="bmEventLivePreview"></div>' +
            '</div>' +
            '<button type="button" id="bmSaveEventBtn" onclick="TWPBrandManager.saveEventBranding()" class="w-full py-2.5 bg-[#08539E] hover:bg-blue-800 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer">บันทึกคำขวัญ &amp; รูปภาพประจำงานลงระบบกลาง</button>' +
          '</div>' +
          '<div id="bmPanelGlobal" class="hidden space-y-3.5">' +
            '<div class="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">' +
              '<div class="flex items-center justify-between"><span class="font-bold text-slate-700">โลโก้หลักของระบบ (PNG โปร่งใสแนะนำ)</span>' +
              '<button type="button" onclick="TWPBrandManager.clearSlot(\'globalLogo\')" class="text-[10px] text-rose-600 hover:underline cursor-pointer">คืนค่าโลโก้ TWP nex เดิม</button></div>' +
              '<div class="flex items-center gap-3"><img id="bmGlobalLogoPrev" src="' + DEFAULT_LOGO_PATH + '" class="h-12 w-auto max-w-[160px] object-contain bg-white border border-slate-200 rounded-lg p-1.5">' +
              '<div class="flex-1 space-y-1"><input type="file" id="bmGlobalLogoFile" accept="image/png,image/jpeg,image/webp" onchange="TWPBrandManager.handleFilePick(this, \'globalLogo\')" class="w-full text-[11px]">' +
              '<div id="bmGlobalLogoInfo" class="text-[10px] text-slate-500">ใช้โลโก้มาตรฐาน TWP nex</div></div></div>' +
            '</div>' +
            '<div><label class="block font-bold text-slate-700 mb-1">คำขวัญกลางขององค์กร (แสดงเมื่อโครงการไม่ได้ตั้งคำขวัญเฉพาะ)</label>' +
            '<input type="text" id="bmGlobalTagline" maxlength="200" placeholder="เช่น ยกระดับการเรียนรู้สู่ห้องเรียนยุคใหม่" class="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs"></div>' +
            '<button type="button" id="bmSaveGlobalBtn" onclick="TWPBrandManager.saveGlobalBranding()" class="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer">บันทึกโลโก้หลัก &amp; คำขวัญกลาง</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
  }

  function setStatus(type, msg) {
    const box = document.getElementById('bmStatusBox');
    if (!box) return;
    if (!msg) { box.className = 'hidden'; box.textContent = ''; return; }
    const cls = type === 'error'
      ? 'rounded-xl p-2.5 text-xs font-semibold bg-rose-50 text-rose-800 border border-rose-200'
      : (type === 'success'
        ? 'rounded-xl p-2.5 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200'
        : 'rounded-xl p-2.5 text-xs font-semibold bg-blue-50 text-blue-800 border border-blue-200');
    box.className = cls;
    box.textContent = msg;
  }

  function switchTab(tab) {
    modalState.tab = tab;
    const isEvt = tab === 'EVENT';
    document.getElementById('bmPanelEvent').classList.toggle('hidden', !isEvt);
    document.getElementById('bmPanelGlobal').classList.toggle('hidden', isEvt);
    document.getElementById('bmTabEvent').className = isEvt ? 'py-2 rounded-xl bg-white text-[#08539E] shadow-xs cursor-pointer' : 'py-2 rounded-xl text-slate-600 hover:text-slate-900 cursor-pointer';
    document.getElementById('bmTabGlobal').className = !isEvt ? 'py-2 rounded-xl bg-white text-[#08539E] shadow-xs cursor-pointer' : 'py-2 rounded-xl text-slate-600 hover:text-slate-900 cursor-pointer';
    setStatus('', '');
  }

  function onSelectEvent(eventId) {
    modalState.eventId = eventId;
    modalState.pending.partnerLogo = null;
    modalState.pending.banner = null;
    const req = ((global.AppState && global.AppState.requests) || []).find(r => r.eventId === eventId);
    const eb = (req && req.eventBranding) || {};
    modalState.currentPartnerLogoUrl = safeUrl(eb.partnerLogoUrl);
    modalState.currentBannerUrl = safeUrl(eb.bannerUrl);
    document.getElementById('bmEventMotto').value = eb.motto || '';
    document.getElementById('bmPartnerName').value = eb.partnerName || '';
    document.getElementById('bmPartnerLogoInfo').textContent = modalState.currentPartnerLogoUrl ? 'มีรูปโลโก้ร่วมบันทึกไว้แล้ว' : 'ยังไม่ได้เลือกรูป';
    document.getElementById('bmBannerInfo').textContent = modalState.currentBannerUrl ? 'มีภาพแบนเนอร์บันทึกไว้แล้ว' : 'ยังไม่ได้เลือกรูป';
    refreshPreview();
  }

  function refreshPreview() {
    const previewEb = {
      motto: document.getElementById('bmEventMotto')?.value || '',
      partnerName: document.getElementById('bmPartnerName')?.value || '',
      partnerLogoUrl: (modalState.pending.partnerLogo && modalState.pending.partnerLogo.dataUrl) || modalState.currentPartnerLogoUrl || '',
      bannerUrl: (modalState.pending.banner && modalState.pending.banner.dataUrl) || modalState.currentBannerUrl || ''
    };
    const el = document.getElementById('bmEventLivePreview');
    if (!el) return;
    if (!previewEb.motto && !previewEb.partnerLogoUrl && !previewEb.bannerUrl) {
      el.innerHTML = '<div class="text-[11px] text-slate-400 text-center py-2">ยังไม่ได้ตั้งค่าคำขวัญหรือรูปภาพเสริม (หน้าเว็บจะแสดงรูปแบบมาตรฐาน)</div>';
      return;
    }
    const parts = [];
    if (previewEb.bannerUrl) parts.push('<img src="' + esc(previewEb.bannerUrl) + '" class="w-full max-h-24 object-cover rounded-lg mb-2 border border-slate-200">');
    parts.push('<div class="flex items-center gap-2.5 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">' +
      (previewEb.partnerLogoUrl ? '<img src="' + esc(previewEb.partnerLogoUrl) + '" class="h-10 max-w-[90px] object-contain bg-white rounded-lg p-1 border">' : '') +
      '<div class="min-w-0 flex-1">' +
      (previewEb.partnerName ? '<div class="text-[10px] text-slate-500 font-semibold">ร่วมจัดโดย: ' + esc(previewEb.partnerName) + '</div>' : '') +
      (previewEb.motto ? '<div class="text-xs font-bold text-[#08539E]">“' + esc(previewEb.motto) + '”</div>' : '') +
      '</div></div>');
    el.innerHTML = parts.join('');
  }

  async function handleFilePick(input, slot) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    setStatus('info', 'กำลังย่อขนาดและเตรียมไฟล์รูปภาพ...');
    try {
      const opts = slot === 'banner' ? { maxSide: 1400, preferPng: false } : { maxSide: 900, preferPng: true };
      const res = await compressImageFile(file, opts);
      modalState.pending[slot] = res;
      if (slot === 'partnerLogo') document.getElementById('bmPartnerLogoInfo').textContent = 'พร้อมอัปโหลด (' + res.width + 'x' + res.height + ', ' + res.kb + ' KB)';
      if (slot === 'banner') document.getElementById('bmBannerInfo').textContent = 'พร้อมอัปโหลด (' + res.width + 'x' + res.height + ', ' + res.kb + ' KB)';
      if (slot === 'globalLogo') {
        document.getElementById('bmGlobalLogoPrev').src = res.dataUrl;
        document.getElementById('bmGlobalLogoInfo').textContent = 'พร้อมอัปโหลด (' + res.width + 'x' + res.height + ', ' + res.kb + ' KB)';
      }
      setStatus('', '');
      refreshPreview();
    } catch (err) {
      setStatus('error', err.message || 'ไม่สามารถประมวลผลรูปภาพได้');
    }
  }

  function clearSlot(slot) {
    modalState.pending[slot] = null;
    if (slot === 'partnerLogo') { modalState.currentPartnerLogoUrl = ''; document.getElementById('bmPartnerLogoFile').value = ''; document.getElementById('bmPartnerLogoInfo').textContent = 'ล้างรูปแล้ว (กดบันทึกเพื่อยืนยัน)'; }
    if (slot === 'banner') { modalState.currentBannerUrl = ''; document.getElementById('bmBannerFile').value = ''; document.getElementById('bmBannerInfo').textContent = 'ล้างรูปแล้ว (กดบันทึกเพื่อยืนยัน)'; }
    if (slot === 'globalLogo') { modalState.currentGlobalLogoUrl = ''; document.getElementById('bmGlobalLogoFile').value = ''; document.getElementById('bmGlobalLogoPrev').src = DEFAULT_LOGO_PATH; document.getElementById('bmGlobalLogoInfo').textContent = 'คืนค่าโลโก้ TWP nex มาตรฐาน (กดบันทึกเพื่อยืนยัน)'; }
    refreshPreview();
  }

  async function saveEventBranding() {
    const { role, name } = getActiveUserContext();
    if (!canEditBranding(role)) return setStatus('error', 'เฉพาะทีม B, ผู้บริหาร และ Admin เท่านั้นที่แก้ไขได้');
    const eventId = modalState.eventId;
    if (!eventId) return setStatus('error', 'กรุณาเลือกโครงการอบรมก่อน');

    const btn = document.getElementById('bmSaveEventBtn');
    btn.disabled = true;
    try {
      let partnerLogoUrl = modalState.currentPartnerLogoUrl || '';
      let bannerUrl = modalState.currentBannerUrl || '';
      if (modalState.pending.partnerLogo) {
        setStatus('info', 'กำลังอัปโหลดโลโก้หน่วยงานร่วมขึ้น Google Drive...');
        const up = await postGas('UPLOAD_BRAND_IMAGE', { operatorRole: role, scope: eventId, slot: 'partner_logo', dataUrl: modalState.pending.partnerLogo.dataUrl });
        partnerLogoUrl = up.directUrl;
      }
      if (modalState.pending.banner) {
        setStatus('info', 'กำลังอัปโหลดภาพแบนเนอร์ขึ้น Google Drive...');
        const up = await postGas('UPLOAD_BRAND_IMAGE', { operatorRole: role, scope: eventId, slot: 'banner', dataUrl: modalState.pending.banner.dataUrl });
        bannerUrl = up.directUrl;
      }
      setStatus('info', 'กำลังบันทึกคำขวัญและรูปประจำงานลง Google Sheet...');
      const saved = await postGas('SAVE_EVENT_BRANDING', {
        operatorRole: role, operatorName: name, eventId,
        motto: document.getElementById('bmEventMotto').value.trim(),
        partnerName: document.getElementById('bmPartnerName').value.trim(),
        partnerLogoUrl, bannerUrl
      });
      const req = ((global.AppState && global.AppState.requests) || []).find(r => r.eventId === eventId);
      if (req) {
        req.eventBranding = saved.eventBranding;
        try { localStorage.setItem('twp_requests_store', JSON.stringify(global.AppState.requests)); } catch (e) { /* ignore */ }
      }
      modalState.pending.partnerLogo = null;
      modalState.pending.banner = null;
      modalState.currentPartnerLogoUrl = partnerLogoUrl;
      modalState.currentBannerUrl = bannerUrl;
      renderEventBrandingBanner('qrModalBrandingPreview', saved.eventBranding, global.AppState && global.AppState.globalBranding, { theme: 'light' });
      setStatus('success', 'บันทึกคำขวัญ & รูปประจำงานเรียบร้อยแล้ว! มีผลทันทีที่หน้าประเมิน ลงทะเบียน และจอฉาย QR');
    } catch (err) {
      setStatus('error', 'บันทึกไม่สำเร็จ: ' + (err.message || err));
    } finally {
      btn.disabled = false;
    }
  }

  async function saveGlobalBranding() {
    const { role, name } = getActiveUserContext();
    if (!canEditBranding(role)) return setStatus('error', 'เฉพาะทีม B, ผู้บริหาร และ Admin เท่านั้นที่แก้ไขได้');
    const btn = document.getElementById('bmSaveGlobalBtn');
    btn.disabled = true;
    try {
      let logoUrl = modalState.currentGlobalLogoUrl || '';
      if (modalState.pending.globalLogo) {
        setStatus('info', 'กำลังอัปโหลดโลโก้หลักขึ้น Google Drive...');
        const up = await postGas('UPLOAD_BRAND_IMAGE', { operatorRole: role, scope: 'GLOBAL', slot: 'main_logo', dataUrl: modalState.pending.globalLogo.dataUrl });
        logoUrl = up.directUrl;
      }
      setStatus('info', 'กำลังบันทึกแบรนด์กลางลงฐานข้อมูล...');
      const saved = await postGas('SAVE_GLOBAL_BRANDING', {
        operatorRole: role, operatorName: name, logoUrl,
        tagline: document.getElementById('bmGlobalTagline').value.trim()
      });
      if (global.AppState) global.AppState.globalBranding = saved.globalBranding;
      modalState.pending.globalLogo = null;
      modalState.currentGlobalLogoUrl = logoUrl;
      applyGlobalBranding(saved.globalBranding);
      setStatus('success', 'อัปเดตโลโก้หลัก & คำขวัญกลางเรียบร้อยแล้ว! มีผลทั่วทั้งระบบทันที');
    } catch (err) {
      setStatus('error', 'บันทึกไม่สำเร็จ: ' + (err.message || err));
    } finally {
      btn.disabled = false;
    }
  }

  function openModal(prefillEventId) {
    const { role } = getActiveUserContext();
    if (!canEditBranding(role)) {
      if (typeof global.showAlert === 'function') global.showAlert('สิทธิ์การแก้ไขโลโก้และคำขวัญสงวนไว้เฉพาะทีมวิชาการ B, ผู้บริหาร และ Admin ครับ', 'warning');
      return;
    }
    ensureModalDom();
    const reqs = (global.AppState && global.AppState.requests) || [];
    const sel = document.getElementById('bmEventSelect');
    sel.innerHTML = reqs.length
      ? reqs.map(r => '<option value="' + esc(r.eventId) + '">' + esc(r.eventId + ' — ' + (r.schoolName || r.province || '') + ' : ' + (r.courseTopic || '').slice(0, 50)) + '</option>').join('')
      : '<option value="">ยังไม่มีโครงการในระบบ</option>';
    const targetId = prefillEventId || (reqs[0] && reqs[0].eventId) || '';
    if (targetId) sel.value = targetId;
    onSelectEvent(sel.value);

    const gb = (global.AppState && global.AppState.globalBranding) || loadCachedGlobalBranding();
    modalState.currentGlobalLogoUrl = safeUrl(gb.logoUrl);
    modalState.pending.globalLogo = null;
    document.getElementById('bmGlobalLogoPrev').src = getEffectiveLogoUrl(gb);
    document.getElementById('bmGlobalTagline').value = gb.tagline || '';
    document.getElementById('bmGlobalLogoInfo').textContent = modalState.currentGlobalLogoUrl ? 'ใช้โลโก้ที่อัปโหลดเองจาก Drive' : 'ใช้โลโก้มาตรฐาน TWP nex';

    switchTab('EVENT');
    document.getElementById('twpBrandManagerModal').classList.remove('hidden');
  }

  function closeModal() {
    const m = document.getElementById('twpBrandManagerModal');
    if (m) m.classList.add('hidden');
  }

  global.TWPBrandManager = {
    DEFAULT_LOGO_PATH, canEditBranding, applyGlobalBranding, renderEventBrandingBanner,
    buildProjectionBrandingHtml, compressImageFile, updatePermissionVisibility,
    openModal, closeModal, switchTab, onSelectEvent, refreshPreview,
    handleFilePick, clearSlot, saveEventBranding, saveGlobalBranding
  };

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
      applyGlobalBranding(loadCachedGlobalBranding());
      updatePermissionVisibility();
    });
  }
})(typeof window !== 'undefined' ? window : globalThis);
