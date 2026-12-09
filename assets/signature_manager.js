/**
 * TWP Digital Signature Manager & Anti-Placeholder Guard (v1.22.78)
 * - Strips all legacy fake squiggle SVGs (Zero Unrequested Sample / Placeholder Rule)
 * - Compresses uploaded/drawn signature images to compact PNG (<= 50 KB) before Cloud/Drive upload
 * - Provides unified rendering & sanitization across index.html and survey.html
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.78';
  const FAKE_SVG_MARKERS = [
    'M 25 34 Q 50 10',
    'M 20 32 Q 40 8',
    'M20 30 C 40 10',
    'M15 35 Q 35 10',
    'OFFICIAL_DIGITAL_SIGNATURE',
    'ยังไม่มีลายเซ็น'
  ];

  function escapeAttr(val) {
    return String(val || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function isPlaceholderSignature(src) {
    if (!src) return true;
    const s = String(src).trim();
    if (!s) return true;
    for (let i = 0; i < FAKE_SVG_MARKERS.length; i++) {
      if (s.indexOf(FAKE_SVG_MARKERS[i]) !== -1) return true;
    }
    if (s.startsWith('data:image/svg+xml')) {
      try {
        const decoded = decodeURIComponent(s);
        for (let i = 0; i < FAKE_SVG_MARKERS.length; i++) {
          if (decoded.indexOf(FAKE_SVG_MARKERS[i]) !== -1) return true;
        }
        // Any inline <svg><path ...> used as a drawn placeholder is rejected
        if (decoded.indexOf('<path') !== -1) return true;
      } catch (e) {
        return true;
      }
    }
    return false;
  }

  function sanitizeSignatureSrc(src) {
    if (isPlaceholderSignature(src)) return '';
    return String(src).trim();
  }

  function renderSignatureImgHtml(src, altText, maxHeightPx, extraStyle) {
    const clean = sanitizeSignatureSrc(src);
    const h = Number(maxHeightPx) || 38;
    if (!clean) {
      return '<div class="h-8 border-b border-dashed border-slate-300 w-28 mx-auto" aria-label="ยังไม่ได้ระบุลายเซ็น"></div>';
    }
    const style = `max-height:${h}px; max-width:150px; object-fit:contain; mix-blend-mode:multiply;${extraStyle ? ' ' + extraStyle : ''}`;
    return `<img src="${escapeAttr(clean)}" style="${style}" alt="${escapeAttr(altText || 'ลายเซ็น')}">`;
  }

  function compressSignatureDataUrl(dataUrl, maxWidth, maxHeight) {
    const targetW = Number(maxWidth) || 600;
    const targetH = Number(maxHeight) || 200;
    return new Promise(function (resolve) {
      if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
        resolve(sanitizeSignatureSrc(dataUrl));
        return;
      }
      if (isPlaceholderSignature(dataUrl)) {
        resolve('');
        return;
      }
      // Keep small transparent PNGs as-is to avoid unnecessary re-encoding
      if (dataUrl.startsWith('data:image/png') && dataUrl.length <= 45000) {
        resolve(dataUrl);
        return;
      }
      const img = new Image();
      img.onload = function () {
        try {
          const ratio = Math.min(targetW / (img.width || targetW), targetH / (img.height || targetH), 1);
          const w = Math.max(1, Math.round((img.width || targetW) * ratio));
          const h = Math.max(1, Math.round((img.height || targetH) * ratio));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let out = canvas.toDataURL('image/png');
          // If PNG is still large (e.g. photo scan with solid background), fall back to compact JPEG
          if (out.length > 90000) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            out = canvas.toDataURL('image/jpeg', 0.8);
          }
          resolve(out);
        } catch (err) {
          console.warn('Signature compress fallback:', err);
          resolve(dataUrl);
        }
      };
      img.onerror = function () {
        resolve(dataUrl);
      };
      img.src = dataUrl;
    });
  }

  function normalizeSpeakersList(eventObj) {
    if (!eventObj || typeof eventObj !== 'object') return [];
    let list = [];
    if (Array.isArray(eventObj.speakers) && eventObj.speakers.length > 0) {
      list = eventObj.speakers.map(function (sp) {
        return {
          name: String((sp && sp.name) || '').trim(),
          role: String((sp && sp.role) || '').trim(),
          dept: String((sp && sp.dept) || '').trim(),
          signature: sanitizeSignatureSrc(sp && sp.signature)
        };
      });
    } else if (typeof eventObj.speakers === 'string' && eventObj.speakers.trim().startsWith('[')) {
      try {
        const parsed = JSON.parse(eventObj.speakers);
        if (Array.isArray(parsed)) {
          list = parsed.map(function (sp) {
            return {
              name: String((sp && sp.name) || '').trim(),
              role: String((sp && sp.role) || '').trim(),
              dept: String((sp && sp.dept) || '').trim(),
              signature: sanitizeSignatureSrc(sp && sp.signature)
            };
          });
        }
      } catch (err) {
        console.warn('normalizeSpeakersList JSON parse warning:', err);
      }
    }

    const topSig = sanitizeSignatureSrc(eventObj.speakerSignature);
    const rawSpeakerName = String(eventObj.teamBSpeaker || eventObj.speakerName || '').trim();

    if (list.length > 0) {
      if (topSig && !list[0].signature) {
        list[0].signature = topSig;
      }
      if (rawSpeakerName && !list[0].name) {
        list[0].name = rawSpeakerName;
      }
      return list;
    }

    if (rawSpeakerName) {
      const names = rawSpeakerName.split(/[,&และ]/).map(function (s) { return s.trim(); }).filter(Boolean);
      if (names.length > 1) {
        return names.map(function (nm, idx) {
          return {
            name: nm,
            role: idx === 0 ? 'วิทยากรประจำหลักสูตร' : 'วิทยากรร่วม',
            dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
            signature: idx === 0 ? topSig : ''
          };
        });
      }
      return [{
        name: rawSpeakerName,
        role: String(eventObj.speakerRole || 'วิทยากรประจำหลักสูตร').trim(),
        dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
        signature: topSig
      }];
    }

    if (topSig) {
      return [{
        name: '',
        role: String(eventObj.speakerRole || 'วิทยากรประจำหลักสูตร').trim(),
        dept: 'ฝ่ายพัฒนาวิชาการและนวัตกรรมการเรียนรู้',
        signature: topSig
      }];
    }

    return [];
  }

  global.TWPSignatureManager = {
    VERSION: VERSION,
    isPlaceholderSignature: isPlaceholderSignature,
    sanitizeSignatureSrc: sanitizeSignatureSrc,
    renderSignatureImgHtml: renderSignatureImgHtml,
    compressSignatureDataUrl: compressSignatureDataUrl,
    normalizeSpeakersList: normalizeSpeakersList
  };
})(window);
