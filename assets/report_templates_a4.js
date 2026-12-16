/**
 * TWP Training System — Executive A4 Report Templates (v1.22.88)
 * Unified TH Sarabun New / Sarabun Typography (Text + Numbers + Tables)
 * Semantic HTML Table Layout (100% compatible with PDF, Microsoft Word, and A4 Print)
 * Clean Modern Letterhead: Brand Logo (TWP nex / Brand Manager) + Company Name + Document Title
 */
(function (global) {
  'use strict';

  const MODULE_VERSION = 'v1.22.88';
  const COMPANY_NAME = 'บริษัท พีดูเอ็ด จำกัด';
  const FONT_STACK = "'TH Sarabun New','TH Sarabun PSK','Sarabun',sans-serif";
  const DEFAULT_LOGO = 'assets/logo.png?v=twpnex2';
  const DEFAULT_DRIVE_URL = 'https://drive.google.com/drive/u/0/folders/1GxHFu2kMPwtl7j3PvnD6wHRb_YwlQGqk';

  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtInt(n) {
    return (Number(n) || 0).toLocaleString('th-TH');
  }

  function fmtDec(n, digits) {
    const val = Number(n) || 0;
    return val.toLocaleString('th-TH', {
      minimumFractionDigits: digits == null ? 2 : digits,
      maximumFractionDigits: digits == null ? 2 : digits
    });
  }

  function resolveHeaderLogo() {
    const gb = global.AppState && global.AppState.globalBranding;
    if (gb && gb.logoUrl && String(gb.logoUrl).trim()) {
      return String(gb.logoUrl).trim();
    }
    return DEFAULT_LOGO;
  }

  function renderLetterhead(docTitle, docSubtitle, refNo, docDate, statusLabel) {
    const logoUrl = resolveHeaderLogo();
    const statusHtml = statusLabel
      ? `<div style="margin-top:3px;"><span style="display:inline-block;border:1px solid #08539E;color:#08539E;background:#eff6ff;padding:1px 8px;font-size:11.5pt;font-weight:700;font-family:${FONT_STACK};">${esc(statusLabel)}</span></div>`
      : '';
    return `
      <table class="layout-table" style="width:100%;border-collapse:collapse;border:none;border-bottom:2.5px solid #08539E;margin-bottom:14px;">
        <tr>
          <td style="border:none;vertical-align:middle;padding:0 8px 10px 0;width:46%;">
            <img src="${esc(logoUrl)}" alt="TWP nex" style="height:40px;width:auto;max-width:190px;display:block;margin-bottom:4px;">
            <div style="font-size:14.5pt;font-weight:700;color:#08539E;line-height:1.25;font-family:${FONT_STACK};">${COMPANY_NAME}</div>
          </td>
          <td style="border:none;vertical-align:middle;text-align:right;padding:0 0 10px 8px;width:54%;">
            <div style="font-size:20pt;font-weight:800;color:#08539E;line-height:1.15;font-family:${FONT_STACK};">${esc(docTitle)}</div>
            ${docSubtitle ? `<div style="font-size:13pt;font-weight:600;color:#334155;margin-top:2px;font-family:${FONT_STACK};">${esc(docSubtitle)}</div>` : ''}
            <div style="font-size:12pt;color:#64748b;margin-top:3px;font-family:${FONT_STACK};">เลขที่อ้างอิง: ${esc(refNo || '-')} &nbsp;|&nbsp; วันที่: ${esc(docDate || '-')}</div>
            ${statusHtml}
          </td>
        </tr>
      </table>`;
  }

  function renderSectionHeading(text) {
    return `<div style="font-size:15pt;font-weight:700;color:#08539E;background:#f1f5f9;border-left:4px solid #08539E;padding:4px 10px;margin:12px 0 8px 0;font-family:${FONT_STACK};page-break-after:avoid;">${esc(text)}</div>`;
  }

  function renderSignatureBlock(d, labels) {
    const isApproved = (d.status === 'APPROVED' || d.status === 'COMPLETED');
    const cleanSig = (s) => (global.TWPSignatureManager ? global.TWPSignatureManager.sanitizeSignatureSrc(s) : String(s || '').trim());
    const execSig = cleanSig(d.approverSignature);
    const sigImg = execSig
      ? `<div style="height:44px;margin:4px auto;text-align:center;"><img src="${esc(execSig)}" alt="ลายเซ็นผู้อนุมัติ" style="max-height:42px;max-width:130px;display:inline-block;"></div>`
      : `<div style="height:36px;border-bottom:1px dotted #94a3b8;width:72%;margin:8px auto 6px auto;"></div>`;

    return `
      <table class="layout-table avoid-break" style="width:100%;border-collapse:collapse;border:none;border-top:1.5px solid #cbd5e1;margin-top:16px;page-break-inside:avoid;">
        <tr>
          <td style="border:none;width:33.33%;text-align:center;vertical-align:top;padding:12px 6px 4px 6px;font-size:13.5pt;line-height:1.35;font-family:${FONT_STACK};">
            <div style="font-weight:700;color:#08539E;">${esc(labels.p1Title)}</div>
            <div style="font-size:12pt;color:#64748b;">${esc(labels.p1Sub)}</div>
            <div style="height:36px;border-bottom:1px dotted #94a3b8;width:72%;margin:8px auto 6px auto;"></div>
            <div style="font-weight:700;color:#0f172a;">( ${esc(d.saleName || d.createdBy || '-')} )</div>
            <div style="font-size:12pt;color:#475569;">ผู้แทนขาย / ผู้ประสานงาน</div>
            <div style="font-size:11.5pt;color:#64748b;">วันที่ ${esc(d.createdAt || '-')}</div>
          </td>
          <td style="border:none;width:33.33%;text-align:center;vertical-align:top;padding:12px 6px 4px 6px;font-size:13.5pt;line-height:1.35;font-family:${FONT_STACK};">
            <div style="font-weight:700;color:#08539E;">${esc(labels.p2Title)}</div>
            <div style="font-size:12pt;color:#64748b;">${esc(labels.p2Sub)}</div>
            <div style="height:36px;border-bottom:1px dotted #94a3b8;width:72%;margin:8px auto 6px auto;"></div>
            <div style="font-weight:700;color:#0f172a;">( ${esc(d.reviewedBy || 'ฝ่ายวิชาการ')} )</div>
            <div style="font-size:12pt;color:#475569;">ฝ่ายพัฒนาวิชาการ</div>
            <div style="font-size:11.5pt;color:#64748b;">วันที่ ${esc(d.createdAt || '-')}</div>
          </td>
          <td style="border:none;width:33.33%;text-align:center;vertical-align:top;padding:12px 6px 4px 6px;font-size:13.5pt;line-height:1.35;font-family:${FONT_STACK};">
            <div style="font-weight:700;color:#047857;">${esc(labels.p3Title)}</div>
            <div style="font-size:12pt;font-weight:700;color:${isApproved ? '#047857' : '#334155'};">[ ${isApproved ? '✓' : '&nbsp;&nbsp;'} ] อนุมัติ &nbsp;&nbsp; [ &nbsp;&nbsp; ] ไม่อนุมัติ</div>
            ${sigImg}
            <div style="font-weight:700;color:#0f172a;">( ${esc(d.approvedBy || 'คุณอินทิรา บุนนาค')} )</div>
            <div style="font-size:12pt;color:#08539E;font-weight:700;">${esc(d.approverRole || d.approverPosition || 'กรรมการผู้จัดการ')}</div>
            <div style="font-size:11.5pt;color:#64748b;">วันที่ ${esc(d.approvedAt || '-')}</div>
          </td>
        </tr>
      </table>`;
  }

  function renderFooter(docLabel, eventId) {
    return `
      <table class="layout-table" style="width:100%;border-collapse:collapse;border:none;border-top:1px solid #cbd5e1;margin-top:14px;">
        <tr>
          <td style="border:none;padding:6px 0 0 0;font-size:11.5pt;color:#64748b;text-align:left;font-family:${FONT_STACK};">
            ${esc(docLabel)} • ${COMPANY_NAME} (EMS ${MODULE_VERSION})
          </td>
          <td style="border:none;padding:6px 0 0 0;font-size:11.5pt;color:#64748b;text-align:right;font-family:${FONT_STACK};">
            รหัสโครงการ: ${esc(eventId || '-')}
          </td>
        </tr>
      </table>`;
  }

  function renderKpiStrip(items) {
    const widthPct = (100 / items.length).toFixed(2) + '%';
    const cells = items.map(function (it) {
      return `
        <td style="width:${widthPct};border:1px solid ${it.border || '#cbd5e1'};background:${it.bg || '#f8fafc'};padding:8px 6px;text-align:center;vertical-align:middle;font-family:${FONT_STACK};">
          <div style="font-size:12.5pt;color:#475569;line-height:1.2;">${esc(it.label)}</div>
          <div style="font-size:16pt;font-weight:800;color:${it.color || '#08539E'};margin-top:2px;line-height:1.2;">${esc(it.value)}</div>
        </td>`;
    }).join('');
    return `<table class="kpi-table" style="width:100%;border-collapse:separate;border-spacing:6px 0;margin:0 -6px 10px -6px;"><tr>${cells}</tr></table>`;
  }

  // =========================================================================
  // 1. OFFICIAL A4 APPROVAL MEMO (บันทึกข้อความขออนุมัติปฏิบัติงาน)
  // =========================================================================
  function renderMemo(d) {
    const savedAmt = Math.max(0, (Number(d.estBudget) || 0) - (Number(d.actualBudget) || 0));
    const statusTh = (d.status === 'APPROVED' || d.status === 'COMPLETED') ? 'อนุมัติแล้ว' : (d.status || 'รอดำเนินการ');
    const outOfPlanBox = (d.isOutOfPlan === 'YES' || d.outOfPlanReason)
      ? `<div style="background:#fffbeb;border:1px solid #f59e0b;border-left:4px solid #d97706;padding:8px 12px;margin:8px 0 10px 0;font-size:14pt;color:#92400e;font-family:${FONT_STACK};"><strong>หมายเหตุกรณีขอจัดนอกแผนประจำปี:</strong> ${esc(d.outOfPlanReason || 'โครงการกรณีเร่งด่วนนอกแผนอนุมัติหลักการประจำปี')}</div>`
      : '';

    return `
      <div class="twp-a4-doc" style="font-family:${FONT_STACK};font-size:15pt;line-height:1.45;color:#0f172a;">
        ${renderLetterhead('บันทึกข้อความ', 'แบบฟอร์มขออนุมัติปฏิบัติงานโครงการอบรม (A4)', d.reportNumber, d.createdAt, statusTh)}

        <table class="layout-table" style="width:100%;border-collapse:collapse;border:none;margin-bottom:10px;font-size:15pt;">
          <tr>
            <td style="border:none;padding:2px 0;width:13%;font-weight:700;color:#08539E;vertical-align:top;">ส่วนงาน</td>
            <td style="border:none;padding:2px 0;border-bottom:1px dotted #94a3b8;" colspan="3">ฝ่ายขายและการตลาด ร่วมกับ ฝ่ายพัฒนาวิชาการ</td>
          </tr>
          <tr>
            <td style="border:none;padding:4px 0 2px 0;font-weight:700;color:#08539E;">ที่</td>
            <td style="border:none;padding:4px 8px 2px 0;border-bottom:1px dotted #94a3b8;width:40%;">${esc(d.reportNumber)}</td>
            <td style="border:none;padding:4px 6px 2px 14px;font-weight:700;color:#08539E;width:10%;">วันที่</td>
            <td style="border:none;padding:4px 0 2px 0;border-bottom:1px dotted #94a3b8;">${esc(d.createdAt)}</td>
          </tr>
          <tr>
            <td style="border:none;padding:4px 0 2px 0;font-weight:700;color:#08539E;vertical-align:top;">เรื่อง</td>
            <td style="border:none;padding:4px 0 2px 0;font-weight:700;color:#0f172a;border-bottom:1px dotted #94a3b8;" colspan="3">ขออนุมัติปฏิบัติงานโครงการอบรมวิชาการ หัวข้อ "${esc(d.courseTopic)}" ณ ${esc(d.schoolName)}</td>
          </tr>
          <tr>
            <td style="border:none;padding:6px 0 2px 0;font-weight:700;color:#08539E;">เรียน</td>
            <td style="border:none;padding:6px 0 2px 0;" colspan="3">กรรมการผู้จัดการ / ผู้มีอำนาจอนุมัติ (ผ่านฝ่ายพัฒนาวิชาการ)</td>
          </tr>
        </table>

        ${renderSectionHeading('1. ความเป็นมาและวัตถุประสงค์ (ฝ่ายขาย — ทีม A)')}
        <p style="margin:0 0 8px 0;text-indent:2cm;text-align:justify;font-size:15pt;">
          ตามที่ฝ่ายขาย (ทีม A) โดย <strong>${esc(d.saleName)}</strong> ได้ประสานงานร่วมกับ <strong>${esc(d.schoolName)}</strong> จังหวัด${esc(d.province)} เพื่อขออนุมัติจัดกิจกรรมประเภท "${esc(d.activityType)}" หัวข้อเรื่อง <strong>"${esc(d.courseTopic)}"</strong> สำหรับผู้บริหารสถานศึกษาและคณะครูผู้สอนจำนวนเป้าหมาย <strong>${fmtInt(d.expectedTrainees)} คน</strong> โดยมีวัตถุประสงค์หลักเพื่อ${esc(d.objective)} และกำหนดเป้าหมายยอดขายสื่อการเรียนรู้สืบเนื่องจากการจัดโครงการเป็นจำนวนเงิน <strong>${fmtInt(d.targetSales)} บาท</strong>
        </p>
        ${outOfPlanBox}

        ${renderSectionHeading('2. แผนการดำเนินงานเชิงวิชาการและโลจิสติกส์ (ฝ่ายวิชาการ — ทีม B)')}
        <p style="margin:0 0 8px 0;text-indent:2cm;text-align:justify;font-size:15pt;">
          ฝ่ายวิชาการ (ทีม B) ได้ตรวจสอบความพร้อมของหลักสูตรและสื่อการบรรยายเรียบร้อยแล้ว กำหนดจัดกิจกรรมในวันที่ <strong>${esc(d.eventDate)}</strong> ณ ${esc(d.venueType === 'โรงเรียน' ? d.schoolName : d.venueType)} โดยมอบหมายให้ <strong>${esc(d.teamBSpeaker || d.speakerType || 'วิทยากรประจำหลักสูตร')}</strong> เป็นวิทยากรหลัก ด้านโลจิสติกส์${d.needAccom ? ` จัดสรรห้องพักจำนวน ${fmtInt(d.roomCount)} ห้อง` : ' ไม่มีความจำเป็นต้องจัดสรรห้องพัก'} และ${d.needTrans ? ` จัดเตรียมยานพาหนะเดินทาง (${esc(d.transDetails || 'รถส่วนกลาง')})` : ' ไม่มีความจำเป็นต้องจัดเตรียมยานพาหนะ'} ความเห็นเพิ่มเติมจากฝ่ายวิชาการ: "${esc(d.teamBNotes)}"
        </p>

        ${renderSectionHeading('3. สรุปงบประมาณและความคุ้มค่าเชิงพาณิชย์')}
        <table class="data-table" style="width:100%;border-collapse:collapse;margin-bottom:10px;font-size:14pt;">
          <thead>
            <tr style="background:#08539E;color:#ffffff;">
              <th style="border:1px solid #08539E;padding:6px 8px;text-align:left;">รายการทางการเงิน</th>
              <th style="border:1px solid #08539E;padding:6px 8px;text-align:right;width:28%;">จำนวนเงิน / สัดส่วน</th>
              <th style="border:1px solid #08539E;padding:6px 8px;text-align:left;width:32%;">หมายเหตุ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">งบประมาณที่เสนอขอเบื้องต้น (ทีม A)</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:right;font-weight:700;">${fmtInt(d.estBudget)} บาท</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">เฉลี่ย ${fmtDec(d.estCostPerHead)} บาท/คน</td>
            </tr>
            <tr style="background:#f8fafc;">
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">งบประมาณตัดจ่ายจริงสุทธิ (ทีม B ตรวจสอบแล้ว)</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:right;font-weight:700;color:#047857;">${fmtInt(d.actualBudget)} บาท</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">${savedAmt > 0 ? 'ประหยัดงบได้ ' + fmtInt(savedAmt) + ' บาท' : 'เป็นไปตามกรอบงบประมาณ'}</td>
            </tr>
            <tr>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">เป้าหมายยอดขายสื่อการเรียนรู้ของโครงการ</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;text-align:right;font-weight:700;color:#08539E;">${fmtInt(d.targetSales)} บาท</td>
              <td style="border:1px solid #cbd5e1;padding:5px 8px;">สัดส่วนงบต่อยอดขายร้อยละ ${esc(d.costRatio)}%</td>
            </tr>
          </tbody>
        </table>

        <p style="margin:6px 0 4px 0;text-indent:2cm;text-align:justify;font-size:15pt;">
          จึงเรียนมาเพื่อโปรดพิจารณาอนุมัติให้ดำเนินการจัดกิจกรรมและอนุมัติกรอบวงเงินงบประมาณจำนวน <strong>${fmtInt(d.actualBudget)} บาท</strong> ตามรายละเอียดข้างต้น
        </p>

        ${renderSignatureBlock(d, {
          p1Title: 'ผู้ขออนุมัติปฏิบัติงาน', p1Sub: '(ฝ่ายขายและการตลาด — ทีม A)',
          p2Title: 'ผู้ตรวจสอบและกลั่นกรอง', p2Sub: '(ฝ่ายพัฒนาวิชาการ — ทีม B)',
          p3Title: 'คำสั่งการ / การอนุมัติ'
        })}
        ${renderFooter('บันทึกข้อความขออนุมัติปฏิบัติงานมาตรฐาน A4', d.eventId)}
      </div>`;
  }

  // =========================================================================
  // 2. EXECUTIVE EVALUATION & COST ANALYSIS REPORT (รายงานประเมิน 10 ข้อ & ต้นทุน)
  // =========================================================================
  function renderEvalReport(d) {
    const exp = d.actualExpenses || {};
    const expTotal = Number(d.actualExpensesTotal || d.actualBudget) || 0;
    const hasRealEval = Boolean(d.hasRealEval);
    const savedAmt = Math.max(0, (Number(d.estBudget) || 0) - (Number(d.actualBudget) || 0));

    const evalTableHtml = hasRealEval
      ? `<table class="data-table" style="width:100%;border-collapse:collapse;font-size:13.5pt;margin-bottom:10px;">
          <thead>
            <tr style="background:#08539E;color:#ffffff;">
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:7%;">ข้อ</th>
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:left;">ประเด็นการประเมินความพึงพอใจมาตรฐาน 10 ข้อ</th>
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:15%;">คะแนน (เต็ม 5)</th>
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:12%;">ร้อยละ</th>
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:15%;">ระดับคุณภาพ</th>
            </tr>
          </thead>
          <tbody>
            ${(d.evalQuestions || []).map(function (q, idx) {
              return `<tr style="${idx % 2 === 1 ? 'background:#f8fafc;' : ''}">
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;font-weight:700;">${esc(q.no)}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 8px;">${esc(q.title)}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;font-weight:700;color:#08539E;">${esc(q.score)}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;">${esc(q.pct)}%</td>
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;font-weight:700;color:#047857;">${esc(q.rating)}</td>
              </tr>`;
            }).join('')}
            <tr style="background:#eff6ff;font-weight:700;">
              <td colspan="2" style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;color:#08539E;">คะแนนเฉลี่ยรวมทุกมิติ (จากผู้ตอบแบบประเมินจริง ${fmtInt(d.evalCount)} คน)</td>
              <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;color:#08539E;">${esc(d.totalAvg)}</td>
              <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;color:#08539E;">${esc(d.totalAvgPct)}%</td>
              <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;color:#047857;">${esc((d.ratingGrade || '').split(' ')[0])}</td>
            </tr>
          </tbody>
        </table>`
      : `<div style="border:1px dashed #94a3b8;background:#f8fafc;padding:12px 14px;text-align:center;font-size:14pt;color:#475569;margin-bottom:10px;">
          ยังไม่มีข้อมูลแบบประเมินความพึงพอใจจากผู้เข้าอบรมในระบบกลางสำหรับโครงการนี้ (จำนวนผู้ตอบแบบประเมิน 0 คน)
        </div>`;

    const expenseItems = [
      { no: 1, name: 'ค่าตอบแทนวิทยากร และผู้ช่วยวิทยากร', amt: Number(exp.expSpeaker) || 0 },
      { no: 2, name: 'ค่ายานพาหนะ การเดินทาง และน้ำมันเชื้อเพลิง', amt: Number(exp.expTravel) || 0 },
      { no: 3, name: 'ค่าห้องพักและที่พักทีมงาน/วิทยากร', amt: Number(exp.expAccom) || 0 },
      { no: 4, name: 'ค่าอาหารกลางวัน อาหารว่าง และเครื่องดื่ม', amt: Number(exp.expFood) || 0 },
      { no: 5, name: 'ค่าเอกสารสิ่งพิมพ์ คู่มือ และชุดกิจกรรม', amt: Number(exp.expDocKit) || 0 },
      { no: 6, name: 'ค่าเช่าสถานที่ โสตทัศนูปกรณ์ และห้องประชุม', amt: Number(exp.expVenue) || 0 },
      { no: 7, name: 'ค่าของที่ระลึก เกียรติบัตร ป้าย และเบ็ดเตล็ด', amt: Number(exp.expMisc) || 0 }
    ];

    const surveyUrl = typeof global.getSurveyFullUrl === 'function'
      ? global.getSurveyFullUrl(d.token || d.eventId, d)
      : ('https://doit-on.github.io/twp-training-system/survey.html?evt=' + encodeURIComponent(d.eventId || ''));
    const driveUrl = d.resourceLink || DEFAULT_DRIVE_URL;

    return `
      <div class="twp-a4-doc" style="font-family:${FONT_STACK};font-size:14.5pt;line-height:1.4;color:#0f172a;">
        ${renderLetterhead('รายงานผลการประเมินและวิเคราะห์ต้นทุน', 'รายงานสรุปผลสัมฤทธิ์การจัดอบรมและต้นทุนต่อหัว (A4)', d.reportNumber, d.approvedAt, '')}

        <table class="data-table" style="width:100%;border-collapse:collapse;margin-bottom:10px;font-size:14pt;">
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;width:20%;">หลักสูตรอบรม</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;font-weight:700;color:#08539E;width:42%;">${esc(d.courseTopic)}</td>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;width:16%;">วันที่จัดงาน</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.eventDate)}</td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">สถานศึกษา/หน่วยงาน</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.schoolName)} (${esc(d.province)})</td>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">ผู้แทนขาย</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.saleName)}</td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">วิทยากรผู้บรรยาย</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;" colspan="3">${esc(d.teamBSpeaker || d.speakerType || '-')}</td>
          </tr>
        </table>

        ${renderSectionHeading('1. ตัวชี้วัดจำนวนผู้เข้าร่วมอบรมและการวิเคราะห์ต้นทุนต่อหัว')}
        ${renderKpiStrip([
          { label: 'เป้าหมายผู้เข้าอบรม', value: fmtInt(d.expectedTrainees) + ' คน', bg: '#f8fafc', border: '#cbd5e1', color: '#0f172a' },
          { label: (Number(d.actualAttendedCount) > 0 ? 'เข้าอบรมจริง (เช็กชื่อ)' : 'ผู้ตอบแบบประเมินจริง'), value: fmtInt(Number(d.actualAttendedCount) > 0 ? d.actualAttendedCount : d.evalCount) + ' คน', bg: '#f0fdf4', border: '#86efac', color: '#047857' },
          { label: 'งบตัดจ่ายจริงสุทธิ', value: fmtInt(d.actualBudget) + ' บาท', bg: '#eff6ff', border: '#93c5fd', color: '#08539E' },
          { label: 'ต้นทุนเฉลี่ยต่อคน', value: fmtDec(d.costPerHead) + ' บาท', bg: '#fffbeb', border: '#fcd34d', color: '#b45309' }
        ])}
        <div style="font-size:14pt;color:#334155;margin-bottom:8px;line-height:1.45;">
          • <strong>ฐานผู้เข้าร่วมและแบบประเมิน:</strong> ${Number(d.registeredCount) > 0 ? `ลงทะเบียน <strong>${fmtInt(d.registeredCount)} คน</strong> • เช็กชื่อเข้าอบรมจริง <strong>${fmtInt(d.actualAttendedCount)} คน</strong> (ตรงกับฐานวิเคราะห์ยอดขาย) • ` : ''}ตอบแบบประเมิน <strong>${fmtInt(d.evalCount)} ชุด</strong>${Number(d.evalVsCheckedInDiff) > 0 ? ` <em>(แบบประเมินมากกว่ายอดเช็กชื่อ +${fmtInt(d.evalVsCheckedInDiff)} ชุด — อาจมีผู้เข้าอบรมบางส่วนไม่ได้เช็กชื่อหน้างาน)</em>` : ''} | ฐานคำนวณต้นทุนต่อหัว: <strong>${esc(d.costBasisLabel || 'ผู้เช็กชื่อเข้าอบรมจริง')} (${fmtInt(d.costBasisCount || d.evalCount || d.expectedTrainees)} คน)</strong><br>
          • <strong>การบริหารงบประมาณ:</strong> งบเสนอขอ ${fmtInt(d.estBudget)} บาท → งบตัดจ่ายจริง <strong>${fmtInt(d.actualBudget)} บาท</strong> ${savedAmt > 0 ? `(ประหยัดงบประมาณได้ ${fmtInt(savedAmt)} บาท)` : ''}<br>
          • <strong>ความคุ้มค่าเชิงพาณิชย์:</strong> เป้าหมายยอดขาย ${fmtInt(d.targetSales)} บาท คิดเป็นสัดส่วนงบต่อยอดขาย (Cost-to-Sales) ร้อยละ <strong>${esc(d.costRatio)}%</strong>
        </div>

        ${renderSectionHeading('2. สรุปผลการประเมินความพึงพอใจ 10 มิติมาตรฐาน')}
        ${evalTableHtml}

        ${renderSectionHeading('3. สรุปรายละเอียดค่าใช้จ่ายจริง 7 หมวดมาตรฐาน')}
        <table class="data-table avoid-break" style="width:100%;border-collapse:collapse;font-size:13.5pt;margin-bottom:10px;page-break-inside:avoid;">
          <thead>
            <tr style="background:#08539E;color:#ffffff;">
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:8%;">ลำดับ</th>
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:left;">หมวดรายการค่าใช้จ่าย</th>
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:right;width:22%;">จำนวนเงิน (บาท)</th>
              <th style="border:1px solid #08539E;padding:5px 6px;text-align:center;width:15%;">สัดส่วน (%)</th>
            </tr>
          </thead>
          <tbody>
            ${expenseItems.map(function (item, idx) {
              const pct = expTotal > 0 ? ((item.amt / expTotal) * 100).toFixed(1) : '0.0';
              return `<tr style="${idx % 2 === 1 ? 'background:#f8fafc;' : ''}">
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;">${item.no}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 8px;">${esc(item.name)}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 8px;text-align:right;font-weight:700;">${fmtInt(item.amt)}</td>
                <td style="border:1px solid #cbd5e1;padding:4px 6px;text-align:center;">${pct}%</td>
              </tr>`;
            }).join('')}
            <tr style="background:#eff6ff;font-weight:700;">
              <td colspan="2" style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;color:#08539E;">รวมค่าใช้จ่ายจริงทั้งสิ้น 7 หมวด</td>
              <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:right;color:#08539E;">${fmtInt(expTotal)}</td>
              <td style="border:1px solid #cbd5e1;padding:6px;text-align:center;color:#08539E;">100.0%</td>
            </tr>
          </tbody>
        </table>

        ${renderSectionHeading('4. ช่องทาง QR Code แบบประเมินและคลังสื่อประกอบการอบรม')}
        <table class="layout-table avoid-break" style="width:100%;border-collapse:separate;border-spacing:8px 0;margin:0 -8px 8px -8px;page-break-inside:avoid;">
          <tr>
            <td style="width:50%;border:1px solid #93c5fd;background:#eff6ff;padding:8px;vertical-align:middle;">
              <table class="layout-table" style="width:100%;border-collapse:collapse;border:none;">
                <tr>
                  <td style="border:none;width:74px;padding-right:8px;vertical-align:middle;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(surveyUrl)}" style="width:68px;height:68px;display:block;border:1px solid #2563eb;background:#ffffff;padding:2px;" alt="QR แบบประเมิน">
                  </td>
                  <td style="border:none;vertical-align:middle;font-size:13pt;line-height:1.3;">
                    <div style="font-weight:700;color:#08539E;">QR สำหรับผู้เข้าอบรม (ประเมิน + วุฒิบัตร)</div>
                    <div style="font-size:12pt;color:#334155;">สแกนเพื่อทำแบบประเมินและดาวน์โหลด e-Certificate</div>
                  </td>
                </tr>
              </table>
            </td>
            <td style="width:50%;border:1px solid #fcd34d;background:#fffbeb;padding:8px;vertical-align:middle;">
              <table class="layout-table" style="width:100%;border-collapse:collapse;border:none;">
                <tr>
                  <td style="border:none;width:74px;padding-right:8px;vertical-align:middle;">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=${encodeURIComponent(driveUrl)}" style="width:68px;height:68px;display:block;border:1px solid #d97706;background:#ffffff;padding:2px;" alt="QR คลังไฟล์">
                  </td>
                  <td style="border:none;vertical-align:middle;font-size:13pt;line-height:1.3;">
                    <div style="font-weight:700;color:#b45309;">QR คลังสื่อและภาพกิจกรรม (Google Drive)</div>
                    <div style="font-size:12pt;color:#78350f;">สแกนเพื่อเปิดไฟล์สไลด์ เอกสารคู่มือ และภาพถ่าย</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>

        ${renderSignatureBlock(d, {
          p1Title: 'ผู้รวบรวมข้อมูล', p1Sub: '(ฝ่ายขายและการตลาด — ทีม A)',
          p2Title: 'ผู้ตรวจสอบทางวิชาการ', p2Sub: '(ฝ่ายพัฒนาวิชาการ — ทีม B)',
          p3Title: 'ผู้อนุมัติและรับทราบผลงาน'
        })}
        ${renderFooter('รายงานผลการประเมินและวิเคราะห์ต้นทุนมาตรฐาน A4', d.eventId)}
      </div>`;
  }

  // =========================================================================
  // 3. PPC OFFICIAL OPERATIONS SUMMARY (รายงานสรุปผลการปฏิบัติงานโครงการ)
  // =========================================================================
  function renderPpcSummary(d) {
    const hasRealEval = Boolean(d.hasRealEval);
    const todayTh = new Date().toLocaleDateString('th-TH');
    const evalSummaryBox = hasRealEval
      ? `<table class="data-table" style="width:100%;border-collapse:collapse;margin-bottom:10px;font-size:14pt;">
          <thead>
            <tr style="background:#08539E;color:#ffffff;">
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:left;">สรุปผลการประเมินความพึงพอใจจากผู้เข้าอบรมจริง</th>
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:center;width:24%;">คะแนนเฉลี่ย (เต็ม 5.00)</th>
              <th style="border:1px solid #08539E;padding:5px 8px;text-align:center;width:22%;">ระดับคุณภาพ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="border:1px solid #cbd5e1;padding:6px 8px;">คะแนนความพึงพอใจเฉลี่ยรวมทุกมิติ (จำนวนผู้ประเมินจริง <strong>${fmtInt(d.evalCount)} คน</strong>)</td>
              <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:800;color:#08539E;">${esc(d.totalAvg)} / 5.00</td>
              <td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;font-weight:700;color:#047857;">${esc((d.ratingGrade || '').split(' ')[0])} (${esc(d.totalAvgPct)}%)</td>
            </tr>
          </tbody>
        </table>`
      : `<div style="border:1px dashed #94a3b8;background:#f8fafc;padding:10px 12px;text-align:center;font-size:14pt;color:#475569;margin-bottom:10px;">
          ยังไม่มีข้อมูลผลประเมินความพึงพอใจจากผู้เข้าอบรมในระบบ (จำนวนผู้ตอบแบบประเมิน 0 คน)
        </div>`;

    return `
      <div class="twp-a4-doc" style="font-family:${FONT_STACK};font-size:14.5pt;line-height:1.4;color:#0f172a;">
        ${renderLetterhead('รายงานสรุปผลการปฏิบัติงานโครงการ', 'รายงานมาตรฐานการติดตามและประเมินผล (PPC Summary A4)', d.reportNumber, todayTh, d.status)}

        ${renderSectionHeading('ส่วนที่ 1: ข้อมูลโครงการและหน่วยงานเป้าหมาย')}
        <table class="data-table" style="width:100%;border-collapse:collapse;margin-bottom:10px;font-size:14pt;">
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;width:22%;">รหัสโครงการ / วันที่</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;width:28%;"><strong>${esc(d.eventId)}</strong> (${esc(d.eventDate)})</td>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;width:20%;">สถานศึกษา/ลูกค้า</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;width:30%;"><strong>${esc(d.schoolName)}</strong></td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">หลักสูตร / ประเภท</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;"><strong>${esc(d.courseTopic)}</strong> (${esc(d.activityType)})</td>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">จังหวัด / ผู้แทนขาย</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.province)} (${esc(d.saleName)})</td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">วัตถุประสงค์เชิงกลยุทธ์</th>
            <td colspan="3" style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.objective)}</td>
          </tr>
        </table>

        ${renderSectionHeading('ส่วนที่ 2: การดำเนินงานเชิงวิชาการและโลจิสติกส์')}
        <table class="data-table" style="width:100%;border-collapse:collapse;margin-bottom:10px;font-size:14pt;">
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;width:24%;">วิทยากรผู้ทรงคุณวุฒิ</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;"><strong>${esc(d.teamBSpeaker || '-')}</strong> (${esc(d.speakerType || 'วิทยากรประจำหลักสูตร')})</td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">ความเห็นฝ่ายวิชาการ</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">${esc(d.teamBNotes)}</td>
          </tr>
          <tr>
            <th style="border:1px solid #cbd5e1;background:#f1f5f9;padding:5px 8px;text-align:left;">การสนับสนุนที่พัก/พาหนะ</th>
            <td style="border:1px solid #cbd5e1;padding:5px 8px;">
              <strong>ห้องพัก:</strong> ${d.needAccom ? `ต้องการ (${fmtInt(d.roomCount)} ห้อง)` : 'ไม่ต้องการ'} &nbsp;|&nbsp;
              <strong>พาหนะเดินทาง:</strong> ${d.needTrans ? `ต้องการ (${esc(d.transDetails || 'ตามกำหนดการ')})` : 'ไม่ต้องการ'}
            </td>
          </tr>
        </table>

        ${renderSectionHeading('ส่วนที่ 3: สรุปงบประมาณและผลตอบแทนเชิงพาณิชย์')}
        ${renderKpiStrip([
          { label: 'งบประมาณที่ขอ (ทีม A)', value: fmtInt(d.estBudget) + ' บาท', bg: '#f8fafc', border: '#cbd5e1', color: '#0f172a' },
          { label: 'งบตัดจ่ายจริง (ทีม B)', value: fmtInt(d.actualBudget) + ' บาท', bg: '#f0fdf4', border: '#86efac', color: '#047857' },
          { label: 'เป้าหมายยอดขาย', value: fmtInt(d.targetSales) + ' บาท', bg: '#eff6ff', border: '#93c5fd', color: '#08539E' },
          { label: 'สัดส่วนงบต่อยอดขาย', value: esc(d.costRatio) + '%', bg: '#fffbeb', border: '#fcd34d', color: '#b45309' }
        ])}

        ${renderSectionHeading('ส่วนที่ 4: ผลการประเมินความพึงพอใจจากผู้เข้าร่วมอบรม')}
        ${evalSummaryBox}

        ${renderSignatureBlock(d, {
          p1Title: 'ผู้จัดทำรายงาน', p1Sub: '(ฝ่ายขายและการตลาด — ทีม A)',
          p2Title: 'ผู้ตรวจสอบวิชาการและการเงิน', p2Sub: '(ฝ่ายพัฒนาวิชาการ — ทีม B)',
          p3Title: 'ผู้มีอำนาจอนุมัติ / ผู้บริหาร'
        })}
        ${renderFooter('รายงานสรุปผลการปฏิบัติงานโครงการมาตรฐาน A4 (PPC Standard)', d.eventId)}
      </div>`;
  }

  global.TWPReportTemplatesA4 = {
    version: MODULE_VERSION,
    resolveHeaderLogo: resolveHeaderLogo,
    renderMemo: renderMemo,
    renderEvalReport: renderEvalReport,
    renderPpcSummary: renderPpcSummary
  };
})(window);
