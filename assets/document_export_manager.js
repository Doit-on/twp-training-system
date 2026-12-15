/**
 * TWP Training System — Document Export Manager (v1.22.81)
 * Modular Strangler Add-on: Reliable Dual-Destination Export (Local Downloads + Google Drive Archive)
 * for A4 PDF, Microsoft Word (.doc), and Print A4 across MEMO, EVAL_REPORT, SUMMARY, and CERTIFICATE.
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.81';
  const FALLBACK_BASE_URL = 'https://doit-on.github.io/twp-training-system/';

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
      if (/^https?:\/\//i.test(href)) {
        return href.split('?')[0].replace(/[^/]*$/, '');
      }
    } catch (e) {}
    return FALLBACK_BASE_URL;
  }

  function getDocMeta(eventId, docType) {
    const cleanId = String(eventId || 'TWP-DOC').trim().replace(/[^A-Za-z0-9_-]/g, '_') || 'TWP-DOC';
    const dt = String(docType || 'SUMMARY').trim().toUpperCase();
    const isLandscape = (dt === 'CERTIFICATE');
    const dateStamp = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Bangkok' });
    const titleMap = {
      MEMO: 'บันทึกขออนุมัติปฏิบัติงาน A4',
      EVAL_REPORT: 'รายงานผลการประเมิน 10 ข้อและต้นทุนต่อหัว A4',
      CERTIFICATE: 'แม่แบบวุฒิบัตรกลาง A4 แนวนอน',
      SUMMARY: 'รายงานสรุปผลการปฏิบัติงาน PPC A4'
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

  function clonePaperWithAbsoluteAssets(paperId) {
    const el = document.getElementById(paperId || 'ppcReportPaper');
    if (!el) return null;
    const clone = el.cloneNode(true);
    const baseDir = getBaseDirUrl();
    clone.querySelectorAll('img').forEach(function (img) {
      const rawSrc = (img.getAttribute('src') || '').trim();
      if (!rawSrc || rawSrc.startsWith('data:') || /^https?:\/\//i.test(rawSrc)) return;
      try {
        img.setAttribute('src', new URL(rawSrc, baseDir).href);
      } catch (e) {}
    });
    clone.querySelectorAll('.no-print, button').forEach(function (n) {
      if (n.classList && n.classList.contains('no-print')) n.remove();
    });
    return clone.innerHTML;
  }

  function buildPrintableHtml(innerHtml, meta, forWord) {
    const pageCss = forWord
      ? (meta.isLandscape
          ? '@page Section1 { size:841.9pt 595.3pt; mso-page-orientation:landscape; margin:24.0pt 28.0pt 24.0pt 28.0pt; }'
          : '@page Section1 { size:595.3pt 841.9pt; margin:36.0pt 42.5pt 36.0pt 42.5pt; }')
      : `@page { size: A4 ${meta.isLandscape ? 'landscape' : 'portrait'}; margin: ${meta.isLandscape ? '8mm' : '16mm 14mm 16mm 18mm'}; }`;

    if (forWord) {
      return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>${escHtml(meta.docTitle)}</title>
<!--[if gte mso 9]><xml><w:WordDocument><w:View>Print</w:View><w:Zoom>100</w:Zoom><w:DoNotOptimizeForBrowser/></w:WordDocument></xml><![endif]-->
<style>
${pageCss}
div.Section1 { page:Section1; font-family:'TH Sarabun New','TH Sarabun PSK','Sarabun',Tahoma,sans-serif; font-size:14pt; color:#0f172a; line-height:1.35; }
body, p, div, span, td, th, li { font-family:'TH Sarabun New','TH Sarabun PSK','Sarabun',Tahoma,sans-serif; }
table { border-collapse:collapse; width:100%; margin-bottom:10px; }
th, td { border:1px solid #cbd5e1; padding:5px 7px; font-size:12pt; vertical-align:top; }
th { background-color:#f1f5f9; font-weight:bold; }
img { max-width:100%; height:auto; }
</style>
</head>
<body><div class="Section1">${innerHtml}</div></body>
</html>`;
    }

    const baseDir = getBaseDirUrl();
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
html, body { font-family:'TH Sarabun New','TH Sarabun PSK','Sarabun',sans-serif; font-size:12pt; margin:0; padding:0; color:#0f172a; background:#ffffff; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
* { box-sizing:border-box; }
table { border-collapse:collapse; width:100%; }
img { max-width:100%; }
tr, .avoid-break { break-inside:avoid; page-break-inside:avoid; }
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

  function base64ToBlob(base64, mimeType) {
    const binStr = atob(base64);
    const len = binStr.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binStr.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  function notify(msg, type) {
    if (typeof global.showAlert === 'function') {
      global.showAlert(msg, type || 'info');
    } else {
      console.log('[Export]', type, msg);
    }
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
      : (tone === 'loading'
          ? 'bg-blue-50 border-blue-200 text-blue-900'
          : 'bg-emerald-50 border-emerald-200 text-emerald-900');
    bar.className = `mb-3 px-3.5 py-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ${palette}`;
    bar.innerHTML = htmlContent;
  }

  async function callBackendExport(action, payload) {
    if (typeof global.postToBackend === 'function' && global.AppState && global.AppState.gasEndpoint) {
      const res = await global.postToBackend(action, payload, { skipOutbox: true });
      if (!res || res.status !== 'SUCCESS') {
        throw new Error((res && res.message) || 'Backend ไม่สามารถสร้างเอกสารได้');
      }
      return res.data || {};
    }
    throw new Error('ยังไม่ได้เชื่อมต่อ Google Apps Script Endpoint');
  }

  function getOperatorName() {
    const u = global.AppState && global.AppState.currentUser;
    return (u && (u.fullName || u.name || u.username)) || 'Operator';
  }

  async function exportPdf(eventId, docType) {
    const btn = document.getElementById('btnExportPdf');
    const originalHtml = btn ? btn.innerHTML : '';
    const innerHtml = clonePaperWithAbsoluteAssets('ppcReportPaper');
    if (!innerHtml) {
      notify('ไม่พบเนื้อหาเอกสารบนหน้าจอสำหรับส่งออก PDF', 'error');
      return;
    }
    const meta = getDocMeta(eventId, docType);
    const pdfHtml = buildPrintableHtml(innerHtml, meta, false);
    const fileName = meta.fileBaseName + '.pdf';

    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>กำลังสร้าง PDF...';
    }
    renderExportStatusBanner(
      '<span><i class="fa-solid fa-spinner fa-spin mr-1.5"></i>กำลังสร้างไฟล์ PDF A4 และจัดเก็บสำเนาลง Google Drive (อาจใช้เวลา 3–10 วินาที)...</span>',
      'loading'
    );

    try {
      const data = await callBackendExport('EXPORT_PPC_REPORT_PDF', {
        eventId: meta.eventId,
        docType: meta.docType,
        fileName: fileName,
        isLandscape: meta.isLandscape,
        htmlContent: pdfHtml,
        operatorName: getOperatorName()
      });

      let localDownloaded = false;
      if (data.pdfBase64) {
        const pdfBlob = base64ToBlob(data.pdfBase64, 'application/pdf');
        triggerBlobDownload(pdfBlob, data.fileName || fileName);
        localDownloaded = true;
      } else if (data.downloadUrl) {
        global.open(data.downloadUrl, '_blank');
        localDownloaded = true;
      }

      const driveLinkHtml = data.fileUrl
        ? `<a href="${escHtml(data.fileUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1"><i class="fa-brands fa-google-drive"></i><span>เปิดไฟล์บน Google Drive</span></a>`
        : '';
      const folderText = data.folderPath ? ` (Google Drive: <strong>${escHtml(data.folderPath)}</strong>)` : '';

      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>${localDownloaded ? 'ดาวน์โหลดไฟล์ <strong>' + escHtml(data.fileName || fileName) + '</strong> ลงโฟลเดอร์ <strong>Downloads</strong> แล้ว' : 'สร้างไฟล์ PDF สำเร็จแล้ว'}${folderText}</span>${driveLinkHtml}`,
        'success'
      );
      notify('✅ ส่งออก PDF สำเร็จ! บันทึกลงโฟลเดอร์ Downloads และสำรองบน Google Drive แล้ว', 'success');
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-triangle-exclamation text-rose-600 mr-1.5"></i>ไม่สามารถสร้าง PDF ผ่าน Cloud ได้ (${escHtml(msg)}) — ระบบเปิดหน้าต่างพิมพ์ A4 (Save as PDF) แทนให้อัตโนมัติครับ</span>`,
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
    const innerHtml = clonePaperWithAbsoluteAssets('ppcReportPaper');
    if (!innerHtml) {
      notify('ไม่พบเนื้อหาเอกสารบนหน้าจอสำหรับส่งออก Word', 'error');
      return;
    }
    const meta = getDocMeta(eventId, docType);
    const wordHtml = buildPrintableHtml(innerHtml, meta, true);
    const fileName = meta.fileBaseName + '.doc';

    // Step 1: Instant local download into user's Downloads folder (0.5s guaranteed!)
    const blob = new Blob(['\uFEFF' + wordHtml], { type: 'application/msword;charset=utf-8' });
    triggerBlobDownload(blob, fileName);
    notify('✅ ดาวน์โหลดไฟล์ Word (' + fileName + ') ลงโฟลเดอร์ Downloads เรียบร้อยแล้ว กำลังสำรองขึ้น Google Drive...', 'success');

    renderExportStatusBanner(
      `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลดไฟล์ <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> แล้ว • <i class="fa-solid fa-spinner fa-spin ml-1 mr-1 text-blue-600"></i>กำลังสำรองขึ้น Google Drive...</span>`,
      'loading'
    );

    // Step 2: Archive copy automatically into Google Drive (TWP_Exported_Documents > YYYY > MM)
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i>กำลังสำรองขึ้น Drive...';
    }
    try {
      const data = await callBackendExport('EXPORT_PPC_REPORT_DOCX', {
        eventId: meta.eventId,
        docType: meta.docType,
        fileName: fileName,
        htmlContent: wordHtml,
        operatorName: getOperatorName()
      });
      const driveLinkHtml = data.fileUrl
        ? `<a href="${escHtml(data.fileUrl)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-lg bg-[#08539E] hover:bg-blue-800 text-white font-bold inline-flex items-center gap-1"><i class="fa-brands fa-google-drive"></i><span>เปิดไฟล์บน Google Drive</span></a>`
        : '';
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> และสำรองบน Google Drive (<strong>${escHtml(data.folderPath || 'TWP_Exported_Documents')}</strong>) เรียบร้อยแล้ว</span>${driveLinkHtml}`,
        'success'
      );
    } catch (err) {
      const msg = (err && err.message) ? err.message : String(err);
      renderExportStatusBanner(
        `<span><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i>ดาวน์โหลด <strong>${escHtml(fileName)}</strong> ลงโฟลเดอร์ <strong>Downloads</strong> เรียบร้อยแล้ว (สำรองขึ้น Drive ไม่สำเร็จ: ${escHtml(msg)})</span>`,
        'success'
      );
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalHtml;
      }
    }
  }

  function printA4(eventId, docType) {
    const innerHtml = clonePaperWithAbsoluteAssets('ppcReportPaper');
    if (!innerHtml) {
      notify('ไม่พบเนื้อหาเอกสารสำหรับสั่งพิมพ์', 'error');
      return;
    }
    const meta = getDocMeta(eventId, docType);
    const fullHtml = buildPrintableHtml(innerHtml, meta, false);
    const win = global.open('', '_blank', meta.isLandscape ? 'height=760,width=1080' : 'height=860,width=960');
    if (!win) {
      notify('เบราว์เซอร์บล็อกหน้าต่างใหม่ กรุณาอนุญาต Popup สำหรับเว็บไซต์นี้แล้วกดใหม่อีกครั้งครับ', 'warning');
      return;
    }
    win.document.open();
    win.document.write(fullHtml);
    win.document.close();
    win.focus();
    const triggerPrint = function () {
      try { win.print(); } catch (e) {}
    };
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
