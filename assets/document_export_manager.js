/**
 * TWP Training System — Document Export Manager (v1.22.82)
 * Dual-Destination Executive Export (Local Downloads + Google Drive Archive)
 * - PDF: Authentic Sarabun High-DPI A4 via whitelisted html2pdf.js + Drive Archive (same exact PDF)
 * - Word (.doc): 100% Unified TH Sarabun New (Thai + English + Numbers) + Semantic Tables + Inline Logo
 * - Print A4: Unified Sarabun + Absolute Assets + Popup-safe (never auto-closes early)
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.82';
  const FALLBACK_BASE_URL = 'https://doit-on.github.io/twp-training-system/';
  const WORD_FONT_CSS = "font-family:'TH Sarabun New','TH Sarabun PSK','Sarabun',sans-serif !important;mso-ascii-font-family:'TH Sarabun New';mso-fareast-font-family:'TH Sarabun New';mso-hansi-font-family:'TH Sarabun New';mso-bidi-font-family:'TH Sarabun New';";

  function escHtml(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getBaseDirUrl() {
    try {
      const href = String(global.location && global.location.href || '');
      if (/^https?:\/\//i.test(href)) return href.split('?')[0].replace(/[^/]*$/, '');
    } catch (e) {}
    return FALLBACK_BASE_URL;
  }

  function getDocMeta(eventId, docType) {
    const cleanId = String(eventId || 'TWP-DOC').trim().replace(/[^A-Za-z0-9_-]/g, '_') || 'TWP-DOC';
    const dt = String(docType || 'SUMMARY').trim().toUpperCase();
    const isLandscape = (dt === 'CERTIFICATE');
    const dateStamp = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });
    const titleMap = {
      MEMO: 'บันทึกข้อความขออนุมัติปฏิบัติงาน A4',
      EVAL_REPORT: 'รายงานผลการประเมินและวิเคราะห์ต้นทุน A4',
      CERTIFICATE: 'แม่แบบวุฒิบัตรกลาง A4 แนวนอน',
      SUMMARY: 'รายงานสรุปผลการปฏิบัติงานโครงการ PPC A4'
    };
    const suffixMap = {
      MEMO: 'Approval_Memo',
      EVAL_REPORT: 'Evaluation_Report',
      CERTIFICATE: 'Master_Certificate',
      SUMMARY: 'PPC_Summary_Report'
    };
    return {
      eventId: String(eventId || '').trim() || 'TWP-DOC',
      docType: dt,
      isLandscape: isLandscape,
      docTitle: (titleMap[dt] || titleMap.SUMMARY) + ' - ' + (eventId || ''),
      fileBaseName: `${cleanId}_${suffixMap[dt] || 'PPC_Report'}_${dateStamp}`
    };
  }

  function imgToDataUrl(srcUrl) {
    return new Promise(function (resolve) {
      if (!srcUrl || srcUrl.startsWith('data:')) return resolve(srcUrl || '');
      const img = new Image();
      img.crossOrigin = 'anonymous';
      const timer = setTimeout(function () { resolve(srcUrl); }, 3500);
      img.onload = function () {
        clearTimeout(timer);
        try {
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          if (!w || !h) return resolve(srcUrl);
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          resolve(canvas.toDataURL('image/png'));
        } catch (e) {
          resolve(srcUrl);
        }
      };
      img.onerror = function () {
        clearTimeout(timer);
        resolve(srcUrl);
      };
      img.src = srcUrl;
    });
  }

  async function clonePaperPrepared(paperId, inlineImages) {
    const el = document.getElementById(paperId || 'ppcReportPaper');
    if (!el) return null;
    const clone = el.cloneNode(true);
    const baseDir = getBaseDirUrl();

    clone.querySelectorAll('.no-print').forEach(function (n) { n.remove(); });

    // Strip stray inline monospace/serif overrides so TH Sarabun / Sarabun is 100% unified
    clone.querySelectorAll('[style]').forEach(function (node) {
      const st = node.getAttribute('style') || '';
      if (/font-family\s*:/i.test(st)) {
        node.setAttribute('style', st.replace(/font-family\s*:[^;]+;?/gi, ''));
      }
    });

    const imgs = Array.from(clone.querySelectorAll('img'));
    await Promise.all(imgs.map(async function (img) {
      let rawSrc = (img.getAttribute('src') || '').trim();
      if (!rawSrc) return;
      if (!rawSrc.startsWith('data:') && !/^https?:\/\//i.test(rawSrc)) {
        try { rawSrc = new URL(rawSrc, baseDir).href; } catch (e) {}
      }
      if (inlineImages && !rawSrc.startsWith('data:')) {
        const dataUri = await imgToDataUrl(rawSrc);
        img.setAttribute('src', dataUri || rawSrc);
      } else {
        img.setAttribute('src', rawSrc);
      }
    }));

    return clone.innerHTML;
  }

  function buildWordHtml(innerHtml, meta) {
    const pageCss = meta.isLandscape
      ? '@page Section1 { size:841.9pt 595.3pt; mso-page-orientation:landscape; margin:24.0pt 28.0pt 24.0pt 28.0pt; }'
      : '@page Section1 { size:595.3pt 841.9pt; margin:36.0pt 42.5pt 36.0pt 42.5pt; }';

    return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${escHtml(meta.docTitle)}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->
<style>
${pageCss}
div.Section1 { page:Section1; ${WORD_FONT_CSS} font-size:15pt; color:#0f172a; line-height:1.4; }
*, body, p, div, span, strong, b, em, i, li, table, tr, td, th, h1, h2, h3, h4 { ${WORD_FONT_CSS} }
table.layout-table { border-collapse:collapse; border:none !important; }
table.layout-table td, table.layout-table th { border:none; }
table.data-table { border-collapse:collapse; width:100%; }
table.data-table th, table.data-table td { border:1px solid #cbd5e1; }
table.kpi-table { width:100%; }
.avoid-break, tr { page-break-inside:avoid; }
</style>
</head>
<body><div class="Section1">${innerHtml}</div></body>
</html>`;
  }

  function buildPrintHtml(innerHtml, meta) {
    const baseDir = getBaseDirUrl();
    const pageCss = `@page { size: A4 ${meta.isLandscape ? 'landscape' : 'portrait'}; margin: ${meta.isLandscape ? '8mm' : '14mm 14mm 14mm 16mm'}; }`;
    return `<!DOCTYPE html>
<html lang="th">
<head>
<meta charset="utf-8">
<base href="${escHtml(baseDir)}">
<title>${escHtml(meta.docTitle)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
${pageCss}
html, body { font-family:'Sarabun','TH Sarabun New','TH Sarabun PSK',sans-serif !important; font-size:14.5pt; margin:0; padding:0; color:#0f172a; background:#ffffff; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
* { box-sizing:border-box; font-family:'Sarabun','TH Sarabun New','TH Sarabun PSK',sans-serif !important; }
table.data-table { border-collapse:collapse; width:100%; }
.avoid-break, tr { break-inside:avoid; page-break-inside:avoid; }
</style>
</head>
<body>${innerHtml}</body>
</html>`;
  }

  function triggerBlobDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      try { document.body.removeChild(a); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e) {}
    }, 1500);
  }

  function blobToBase64(blob) {
    return new Promise(function (resolve, reject) {
      const reader = new FileReader();
      reader.onloadend = function () {
        const res = String(reader.result || '');
        const idx = res.indexOf(',');
        resolve(idx >= 0 ? res.slice(idx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  function base64ToBlob(base64, mimeType) {
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mimeType });
  }

  function notify(msg, type) {
    if (typeof global.showAlert === 'function') global.showAlert(msg, type || 'info');
  }

  function renderExportStatusBanner(htmlContent, tone) {
    const modal = document.getElementById('ppcReportModal');
    if (!modal) return;
    let bar = document.getElementById('ppcExportStatusBanner');
    if (!bar) {
      const paper = document.getElementById('ppcReportPaper');
      if (!paper || !paper.parentElement) return;
      bar = document.createElement('div');
      bar.id = 'ppcExportStatusBanner';
      paper.parentElement.insertBefore(bar, paper);
    }
    const palette = tone === 'error'
      ? 'bg-rose-50 border-rose-200 text-rose-900'
      : (tone === 'loading' ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900');
    bar.className = `mb-3 px-3.5 py-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${palette}`;
    bar.innerHTML = htmlContent;
  }

  function getOperatorName() {
    const u = global.AppState && global.AppState.currentUser;
    return (u && (u.fullName || u.name || u.username)) || 'Operator';
  }

  async function callBackendExport(action, payload) {
    if (typeof global.postToBackend === 'function' && global.AppState && global.AppState.gasEndpoint) {
      const res = await global.postToBackend(action, payload, { skipOutbox: true });
      if (!res || res.status !== 'SUCCESS') {
        throw new Error((res && res.message) || 'Backend ไม่สามารถบันทึกเอกสารลง Drive ได้');
      }
      return res.data || {};
    }
    throw new Error('ยังไม่ได้เชื่อมต่อ Google Apps Script Endpoint');
  }

  async function renderClientSarabunPdfBlob(innerHtml, meta) {
    if (typeof global.html2pdf !== 'function') return null;
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready; } catch (e) {}
    }

    const host = document.createElement('div');
    host.style.cssText = `position:fixed;left:-10000px;top:0;width:${meta.isLandscape ? '1060px' : '740px'};background:#ffffff;color:#0f172a;padding:0;margin:0;font-family:'Sarabun','TH Sarabun New',sans-serif;`;
    host.innerHTML = `<style>
      .twp-pdf-root, .twp-pdf-root * { font-family:'Sarabun','TH Sarabun New','TH Sarabun PSK',sans-serif !important; box-sizing:border-box; }
      .twp-pdf-root .avoid-break, .twp-pdf-root tr { page-break-inside:avoid; break-inside:avoid; }
    </style><div class="twp-pdf-root">${innerHtml}</div>`;
    document.body.appendChild(host);

    try {
      const opt = {
        margin: meta.isLandscape ? [6, 6, 6, 6] : [12, 12, 12, 12],
        filename: meta.fileBaseName + '.pdf',
        image: { type: 'jpeg', quality: 0.96 },
        html2canvas: { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#ffffff', logging: false },
        jsPDF: { unit: 'mm', format: 'a4', orientation: meta.isLandscape ? 'landscape' : 'portrait' },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
      };
      return await global.html2pdf().set(opt).from(host.querySelector('.twp-pdf-root')).outputPdf('blob');
    } finally {
      try { document.body.removeChild(host); } catch (e) {}
    }
  }

  async function exportPdf(eventId, docType) {
    const btn = document.getElementById('btnExportPdf');
    const originalHtml = btn ? btn.innerHTML : '';
    const meta = getDocMeta(eventId, docType);
    const fileName = meta.fileBaseName + '.pdf';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>กำลังสร้าง PDF...';
    }
    renderExportStatusBanner(
      '<span><i class="fa-solid fa-spinner fa-spin mr-1.5"></i>กำลังสร้างไฟล์ PDF ฟอนต์ Sarabun แท้พร้อมโลโก้ TWP nex และจัดเก็บสำเนาลง Google Drive...</span>',
      'loading'
    );

    try {
      const innerHtml = await clonePaperPrepared('ppcReportPaper', true);
      if (!innerHtml) throw new Error('ไม่พบเนื้อหาเอกสารบนหน้าจอ');

      let pdfBlob = null;
      try {
        pdfBlob = await renderClientSarabunPdfBlob(innerHtml, meta);
      } catch (clientPdfErr) {
        console.warn('Client html2pdf warning, falling back to backend PDF:', clientPdfErr);
      }

      if (pdfBlob && pdfBlob.size > 500) {
        // 1. Download authentic Sarabun PDF immediately to user's Downloads folder
        triggerBlobDownload(pdfBlob, fileName);
        renderExportStatusBanner(
          `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลดไฟล์ <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> แล้ว • <i class="fa-solid fa-spinner fa-spin ml-1 mr-1 text-blue-600"></i>กำลังสำรองไฟล์เดียวกันขึ้น Google Drive...</span>`,
          'loading'
        );

        // 2. Archive the exact same Sarabun PDF to Google Drive (TWP_Exported_Documents > YYYY > MM)
        try {
          const pdfBase64 = await blobToBase64(pdfBlob);
          const data = await callBackendExport('EXPORT_PPC_REPORT_PDF', {
            eventId: meta.eventId,
            docType: meta.docType,
            fileName: fileName,
            isLandscape: meta.isLandscape,
            pdfBase64: pdfBase64,
            operatorName: getOperatorName()
          });
          const driveLink = data.fileUrl
            ? `<a href="${escHtml(data.fileUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"><i class="fa-brands fa-google-drive"></i><span>เปิดไฟล์บน Google Drive</span></a>`
            : '';
          renderExportStatusBanner(
            `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(fileName)}</strong> (ฟอนต์ Sarabun แท้) ลงโฟลเดอร์ <strong>Downloads</strong> และสำรองบน Google Drive (<strong>${escHtml(data.folderPath || 'TWP_Exported_Documents')}</strong>) เรียบร้อยแล้ว</span>${driveLink}`,
            'success'
          );
          notify('✅ ส่งออก PDF สำเร็จ! ลงโฟลเดอร์ Downloads และสำรองบน Google Drive แล้ว', 'success');
        } catch (driveErr) {
          renderExportStatusBanner(
            `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> เรียบร้อยแล้ว (สำรองขึ้น Drive ไม่สำเร็จ: ${escHtml(driveErr.message || driveErr)})</span>`,
            'success'
          );
          notify('✅ ดาวน์โหลด PDF ลงโฟลเดอร์ Downloads สำเร็จแล้ว', 'success');
        }
        return;
      }

      // Fallback to Backend PDF renderer if html2pdf unavailable
      const printHtml = buildPrintHtml(innerHtml, meta);
      const data = await callBackendExport('EXPORT_PPC_REPORT_PDF', {
        eventId: meta.eventId,
        docType: meta.docType,
        fileName: fileName,
        isLandscape: meta.isLandscape,
        htmlContent: printHtml,
        operatorName: getOperatorName()
      });
      if (data.pdfBase64) triggerBlobDownload(base64ToBlob(data.pdfBase64, 'application/pdf'), data.fileName || fileName);
      else if (data.downloadUrl) global.open(data.downloadUrl, '_blank');
      const driveLink = data.fileUrl
        ? `<a href="${escHtml(data.fileUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"><i class="fa-brands fa-google-drive"></i><span>เปิดไฟล์บน Google Drive</span></a>`
        : '';
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(data.fileName || fileName)}</strong> และสำรองบน Google Drive (<strong>${escHtml(data.folderPath || 'TWP_Exported_Documents')}</strong>) แล้ว</span>${driveLink}`,
        'success'
      );
      notify('✅ ส่งออก PDF สำเร็จ!', 'success');
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-triangle-exclamation text-rose-600 mr-1.5"></i>สร้าง PDF อัตโนมัติไม่สำเร็จ (${escHtml(msg)}) — เปิดหน้าต่างพิมพ์ A4 (Save as PDF) แทนให้แล้วครับ</span>`,
        'error'
      );
      notify('เปิดหน้าต่างบันทึก PDF ผ่านเบราว์เซอร์แทน (เลือกปลายทาง: Save as PDF)', 'warning');
      printA4(meta.eventId, meta.docType);
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  }

  async function exportWord(eventId, docType) {
    const btn = document.getElementById('btnExportDocx');
    const originalHtml = btn ? btn.innerHTML : '';
    const meta = getDocMeta(eventId, docType);
    const fileName = meta.fileBaseName + '.doc';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>กำลังสร้าง Word...';
    }
    try {
      const innerHtml = await clonePaperPrepared('ppcReportPaper', true);
      if (!innerHtml) throw new Error('ไม่พบเนื้อหาเอกสารบนหน้าจอ');
      const wordHtml = buildWordHtml(innerHtml, meta);

      // 1. Instant local download to Downloads folder
      const blob = new Blob(['\uFEFF' + wordHtml], { type: 'application/msword;charset=utf-8' });
      triggerBlobDownload(blob, fileName);
      notify('✅ ดาวน์โหลดไฟล์ Word (' + fileName + ') ลงโฟลเดอร์ Downloads เรียบร้อยแล้ว กำลังสำรองขึ้น Google Drive...', 'success');

      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลดไฟล์ <strong>${escHtml(fileName)}</strong> (ฟอนต์ TH Sarabun New ทั้งชุด) ลงโฟลเดอร์ <strong>Downloads</strong> แล้ว • <i class="fa-solid fa-spinner fa-spin ml-1 mr-1 text-blue-600"></i>กำลังสำรองขึ้น Google Drive...</span>`,
        'loading'
      );

      // 2. Archive copy automatically to Google Drive
      const data = await callBackendExport('EXPORT_PPC_REPORT_DOCX', {
        eventId: meta.eventId,
        docType: meta.docType,
        fileName: fileName,
        htmlContent: wordHtml,
        operatorName: getOperatorName()
      });
      const driveLink = data.fileUrl
        ? `<a href="${escHtml(data.fileUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-[#08539E] hover:bg-blue-800 text-white font-bold inline-flex items-center gap-1"><i class="fa-brands fa-google-drive"></i><span>เปิดไฟล์บน Google Drive</span></a>`
        : '';
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> และสำรองบน Google Drive (<strong>${escHtml(data.folderPath || 'TWP_Exported_Documents')}</strong>) เรียบร้อยแล้ว</span>${driveLink}`,
        'success'
      );
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลดไฟล์ Word ลงโฟลเดอร์ <strong>Downloads</strong> แล้ว (สำรองขึ้น Drive ไม่สำเร็จ: ${escHtml(msg)})</span>`,
        'success'
      );
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  }

  async function printA4(eventId, docType) {
    const innerHtml = await clonePaperPrepared('ppcReportPaper', false);
    if (!innerHtml) {
      notify('ไม่พบเนื้อหาเอกสารสำหรับสั่งพิมพ์', 'error');
      return;
    }
    const meta = getDocMeta(eventId, docType);
    const fullHtml = buildPrintHtml(innerHtml, meta);
    const win = global.open('', '_blank', meta.isLandscape ? 'height=760,width=1080' : 'height=860,width=960');
    if (!win) {
      notify('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาต Popup สำหรับเว็บไซต์นี้แล้วกดใหม่อีกครั้งครับ', 'warning');
      return;
    }
    win.document.open();
    win.document.write(fullHtml);
    win.document.close();
    win.focus();
    const triggerPrint = function () { try { win.print(); } catch (e) {} };
    if (win.document && win.document.fonts && win.document.fonts.ready) {
      win.document.fonts.ready.then(function () { setTimeout(triggerPrint, 350); });
    } else {
      setTimeout(triggerPrint, 650);
    }
  }

  global.TWPDocumentExportManager = {
    version: MODULE_VERSION,
    exportPdf: exportPdf,
    exportWord: exportWord,
    printA4: printA4
  };
})(window);
