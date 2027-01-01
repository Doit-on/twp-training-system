/**
 * TWP Training System — In-App Thai User Manual Modal & A4 Print Engine (v1.22.98)
 * Complies with Master Standard [USER-MANUAL-REQUIRED] (<= 260 lines):
 *  - Accessible Modal (role="dialog", Esc to close, >= 44px touch targets, >= 14px mobile text)
 *  - 7-Part User-Friendly Thai Manual + A4 Print (TH Sarabun New, break-inside: avoid)
 */
(function (global) {
  'use strict';

  const VERSION = '1.22.98';
  const RELEASE_DATE = '2027-01-01';

  function buildManualBodyHtml() {
    return (
      '<div class="space-y-5 text-sm leading-relaxed text-slate-800">' +
        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">1. ภาพรวมระบบ & ตารางสิทธิ์ผู้ใช้งาน</h4>' +
          '<p>ระบบ <strong>TWP Training System</strong> ใช้บริหารคำขอจัดอบรมวิชาการตั้งแต่การขออนุมัติโดยฝ่ายขาย (ทีม A) → ตรวจความพร้อมโดยฝ่ายวิชาการ (ทีม B) → อนุมัติงบโดยผู้บริหาร → ลงทะเบียน/เช็กชื่อหน้างาน → ประเมิน 10 ข้อและออกวุฒิบัตร e-Certificate → วิเคราะห์ความสัมพันธ์ยอดขาย</p>' +
          '<div class="overflow-x-auto"><table class="w-full text-xs border-collapse border border-slate-200">' +
            '<thead><tr class="bg-blue-50 text-[#08539E]"><th class="border border-slate-200 p-2 text-left">บทบาท (Role)</th><th class="border border-slate-200 p-2 text-left">ทางเข้าใช้งาน</th><th class="border border-slate-200 p-2 text-left">สิทธิ์หลักที่ทำได้</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="border border-slate-200 p-2 font-bold">พนักงานขาย (Team A)</td><td class="border border-slate-200 p-2">ระบบงานอบรม (index.html) → เมนู พนักงานขายขอจัดอบรม</td><td class="border border-slate-200 p-2">สร้างคำขอจัดอบรม 5 ประเภท + รายละเอียด ดูปฏิทินคิวงานกลางกันวันชนกัน และติดตามเฉพาะคำขอของตนเอง</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-bold">ผจก.ธุรการขาย (Team A Lead)</td><td class="border border-slate-200 p-2">ระบบงานอบรม (index.html)</td><td class="border border-slate-200 p-2">พิจารณาคำขอจากพนักงานขาย (เห็นชอบส่งต่อทีม B / ส่งกลับแก้ไข / ไม่อนุมัติ)</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-bold">ฝ่ายวิชาการ (Team B)</td><td class="border border-slate-200 p-2">พอร์ทัลหลัก (index.html)</td><td class="border border-slate-200 p-2">รับงาน ระบุวิทยากร บันทึกค่าใช้จ่ายจริง จัดการลายเซ็น/โลโก้ ส่งออก PDF/Word A4 ส่ง e-Cert ซ้ำ</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-bold">ผู้บริหาร (Executive)</td><td class="border border-slate-200 p-2">พอร์ทัลหลัก (index.html)</td><td class="border border-slate-200 p-2">อนุมัติ/ส่งกลับงบประมาณ ดูรายงานประเมินผล วิเคราะห์ยอดขายแท็บ 7 และปลดล็อกแก้ไขหลังอนุมัติ</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-bold">ผู้ดูแลระบบ (Admin)</td><td class="border border-slate-200 p-2">พอร์ทัลหลัก (index.html)</td><td class="border border-slate-200 p-2">จัดการบัญชีผู้ใช้ (Team Accounts) ปลดล็อกบัญชีที่ถูกล็อก และดูแลความปลอดภัย/Backup</td></tr>' +
            '</tbody></table></div>' +
        '</section>' +

        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">2. การเริ่มต้นใช้งาน & เข้าสู่ระบบ</h4>' +
          '<ul class="list-disc pl-5 space-y-1">' +
            '<li>เปิดลิงก์ระบบหลัก (สำหรับทีม B / ผู้บริหาร / Admin) หรือลิงก์ <strong>sales_request.html</strong> (สำหรับพนักงานขายทุกคน) บนคอมพิวเตอร์ แท็บเล็ต หรือมือถือ</li>' +
            '<li>กรอก <strong>ชื่อผู้ใช้ (Username)</strong> และ <strong>รหัสผ่าน (Password)</strong> ที่ได้รับจาก Admin แล้วกดปุ่ม <strong>[ยืนยันการเข้าสู่ระบบ]</strong></li>' +
            '<li>สังเกตป้ายสถานะด้านบน: <strong>🟢 พร้อมทำงาน</strong> หมายถึงเชื่อมต่อ Cloud สมบูรณ์ • <strong>🔒 นโยบาย PDPA</strong> แสดงมาตรฐานคุ้มครองข้อมูลส่วนบุคคล</li>' +
          '</ul>' +
        '</section>' +

        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">3. ขั้นตอนการใช้งานหลัก (Step-by-Step)</h4>' +
          '<ol class="list-decimal pl-5 space-y-1.5">' +
            '<li><strong>พนักงานขายแจ้งขอจัดอบรม → ผจก.ธุรการขายพิจารณา:</strong> เข้าหน้าหลัก <strong>ระบบงานอบรม</strong> → ระบบเปิดเมนู <strong>พนักงานขายขอจัดอบรม</strong> อัตโนมัติ → เช็ก <strong>ปฏิทินคิวงานอบรมกลาง</strong> เพื่อกันวันชนกัน → เลือกประเภทอบรม (5 แบบ) และกรอกรายละเอียด → กดส่งให้ <strong>ผจก.ธุรการขาย</strong> พิจารณาส่งต่อเข้ากระบวนการปกติ (ทีม B)</li>' +
            '<li><strong>ฝ่ายวิชาการตรวจสอบ & ผู้บริหารอนุมัติ:</strong> ทีม B กดรับเรื่อง ตรวจสอบวิทยากร/ค่าใช้จ่าย → ส่งต่อผู้บริหารกด <strong>[อนุมัติ]</strong></li>' +
            '<li><strong>ลงทะเบียน & เช็กชื่อหน้างาน:</strong> แชร์ QR หน้าลงทะเบียน (<strong>register.html</strong>) ให้ครูเช็กชื่อหน้างานจริง (ระบบใช้ยอดเช็กชื่อจริงเป็นฐานมาตรฐานเดียวทั้งรายงานประเมินและวิเคราะห์ยอดขาย)</li>' +
            '<li><strong>ประเมิน 10 ข้อ & รับวุฒิบัตร e-Certificate:</strong> ครูสแกน QR หน้าประเมิน (<strong>survey.html</strong>) กรอกคะแนน 10 ข้อและรับวุฒิบัตรพร้อมลายเซ็นจริงทางอีเมลทันที</li>' +
            '<li><strong>วิเคราะห์ยอดขาย (แท็บ 7) & ส่งออกรายงาน A4:</strong> เลือกโครงการเพื่อเทียบคู่ค้าเดิม (Q1/Q2) กับโรงเรียนใหม่ (Q3/Q4) และกด <strong>[ดาวน์โหลด PDF / Word A4]</strong> ซึ่งบันทึกทั้งลงเครื่องและ Google Drive อัตโนมัติ</li>' +
          '</ol>' +
        '</section>' +

        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">4. การซิงค์ข้อมูล & การทำงานเมื่ออินเทอร์เน็ตขัดข้อง</h4>' +
          '<p>ระบบจะบันทึกฉบับร่างไว้ชั่วคราวในเครื่องขณะกรอกข้อมูล และมีหน้าต่างแจ้งเตือนซิงค์หากมีข้อมูลที่ยังไม่ได้ส่งเข้าสู่ระบบกลาง กรุณากดปุ่ม <strong>[บันทึกและซิงค์เข้าสู่ระบบตอนนี้]</strong> และรอจนขึ้นสถานะ <strong>🟢 พร้อมทำงาน / ซิงค์สำเร็จ</strong> ก่อนปิดแท็บหรือออกจากระบบ</p>' +
        '</section>' +

        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">5. คำถามที่พบบ่อย & การแก้ปัญหาเบื้องต้น (FAQ)</h4>' +
          '<div class="overflow-x-auto"><table class="w-full text-xs border-collapse border border-slate-200">' +
            '<thead><tr class="bg-slate-100"><th class="border border-slate-200 p-2 text-left">อาการที่พบ</th><th class="border border-slate-200 p-2 text-left">สาเหตุที่เป็นไปได้</th><th class="border border-slate-200 p-2 text-left">วิธีแก้ไขด้วยตนเอง</th></tr></thead>' +
            '<tbody>' +
              '<tr><td class="border border-slate-200 p-2 font-semibold">แจ้งบัญชีถูกล็อก 15 นาที</td><td class="border border-slate-200 p-2">กรอกรหัสผ่านผิดติดต่อกัน 5 ครั้ง</td><td class="border border-slate-200 p-2">รอ 15 นาทีแล้วลองใหม่ หรือแจ้ง Admin ปลดล็อกให้ทันที</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-semibold">ขึ้น ERR_TIMEOUT</td><td class="border border-slate-200 p-2">อินเทอร์เน็ตช้าหรือระบบ Cloud กำลังตื่น</td><td class="border border-slate-200 p-2">กดปุ่มลองใหม่ 1 ครั้ง (ระบบมีรหัสกันส่งข้อมูลซ้ำอยู่แล้ว)</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-semibold">มีแถบแจ้งเวอร์ชันใหม่</td><td class="border border-slate-200 p-2">มีการอัปเดตระบบชุดใหม่ขึ้นเว็บ</td><td class="border border-slate-200 p-2">บันทึกงานที่ทำค้างแล้วกดปุ่มรีเฟรช หรือกด Ctrl+F5</td></tr>' +
              '<tr><td class="border border-slate-200 p-2 font-semibold">เซสชันหมดอายุระหว่างวัน</td><td class="border border-slate-200 p-2">ครบกำหนดอายุล็อกอินเพื่อความปลอดภัย (6 ชม.)</td><td class="border border-slate-200 p-2">กรอกรหัสผ่านเข้าสู่ระบบใหม่ ฉบับร่างที่พิมพ์ไว้ไม่หาย</td></tr>' +
            '</tbody></table></div>' +
        '</section>' +

        '<section class="space-y-2">' +
          '<h4 class="text-base font-bold text-[#08539E] border-b border-blue-100 pb-1">6. ความปลอดภัย ข้อมูลส่วนบุคคล (PDPA) & ติดต่อผู้ดูแลระบบ</h4>' +
          '<p>กรุณาอย่าแชร์รหัสผ่านส่วนตัวให้ผู้อื่น และอย่ากรอกข้อมูลที่ระบบไม่ได้ร้องขอ — <strong>ระบบนี้ไม่มีนโยบายขอเลขประจำตัวประชาชนหรือเลขที่บัญชีธนาคาร</strong> หากพบปัญหาหรือรหัสข้อผิดพลาด (เช่น ERR_...) กรุณาจับภาพหน้าจอส่งให้ผู้ดูแลระบบ (Admin)</p>' +
        '</section>' +

        '<section class="space-y-1 text-xs bg-slate-50 border border-slate-200 rounded-2xl p-3">' +
          '<h4 class="font-bold text-slate-900">7. เวอร์ชันปัจจุบัน: v' + VERSION + ' (' + RELEASE_DATE + ')</h4>' +
          '<p class="text-slate-600">อัปเดตล่าสุด: พอร์ทัลฝ่ายขายแยกสิทธิ์ (sales_request.html), ระบบยืนยันตัวตนและล็อกสิทธิ์ฝั่ง Server ครบชุด, โหมดฉุกเฉินและบันทึกความปลอดภัย, ปรับความเร็ววิเคราะห์ยอดขาย, รายงาน A4 มาตรฐานบริษัท พีดูเอ็ด จำกัด และคู่มือการใช้งานฉบับสมบูรณ์พร้อมพิมพ์ A4</p>' +
        '</section>' +
      '</div>'
    );
  }

  function ensureModal() {
    if (document.getElementById('twpUserManualModal')) return;
    const wrap = document.createElement('div');
    wrap.id = 'twpUserManualModal';
    wrap.className = 'hidden fixed inset-0 z-[9997] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 no-print';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'twpUserManualTitle');
    wrap.innerHTML =
      '<div class="bg-white rounded-3xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">' +
        '<div class="bg-[#08539E] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">' +
          '<div><h3 id="twpUserManualTitle" class="text-base font-bold">❓ คู่มือการใช้งานระบบ TWP Training System</h3><p class="text-[11px] text-blue-100">บริษัท พีดูเอ็ด จำกัด • รุ่น v' + VERSION + ' (' + RELEASE_DATE + ')</p></div>' +
          '<div class="flex items-center gap-2">' +
            '<button type="button" onclick="TWPUserManual.printA4()" class="min-h-[44px] px-3.5 py-2 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs font-bold border border-white/25 cursor-pointer">🖨️ พิมพ์ A4</button>' +
            '<button type="button" aria-label="ปิดคู่มือการใช้งาน" onclick="TWPUserManual.close()" class="w-11 h-11 rounded-xl bg-white/15 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer"><i class="fa-solid fa-xmark"></i></button>' +
          '</div>' +
        '</div>' +
        '<div id="twpUserManualBody" class="p-5 sm:p-6 overflow-y-auto flex-1">' + buildManualBodyHtml() + '</div>' +
        '<div class="px-5 py-3 bg-slate-50 border-t border-slate-200 flex justify-end shrink-0"><button type="button" onclick="TWPUserManual.close()" class="min-h-[44px] px-5 py-2 bg-[#08539E] hover:bg-blue-900 text-white rounded-xl text-xs font-bold cursor-pointer">ปิดหน้าต่าง</button></div>' +
      '</div>';
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    document.body.appendChild(wrap);
  }

  function open() { ensureModal(); const m = document.getElementById('twpUserManualModal'); if (m) m.classList.remove('hidden'); }
  function close() { const m = document.getElementById('twpUserManualModal'); if (m) m.classList.add('hidden'); }

  function printA4() {
    const win = global.open('', '_blank', 'width=860,height=900');
    if (!win) { if (typeof global.showToast === 'function') global.showToast({ variant: 'warning', title: 'หน้าต่างพิมพ์ถูกบล็อก', message: 'กรุณาอนุญาต Pop-up แล้วกดใหม่อีกครั้ง' }); return; }
    win.document.write(
      '<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>คู่มือการใช้งาน TWP Training System v' + VERSION + '</title>' +
      '<link href="https://fonts.googleapis.com/css2?family=Sarabun:wght@400;600;700&display=swap" rel="stylesheet">' +
      '<style>@page{size:A4 portrait;margin:15mm;}body{font-family:"TH Sarabun New","Sarabun",sans-serif;font-size:14.5pt;line-height:1.45;color:#0f172a;margin:0;}h1{font-size:20pt;color:#08539E;margin:0 0 4px;}h4{font-size:15.5pt;color:#08539E;margin:14px 0 6px;border-bottom:1px solid #cbd5e1;padding-bottom:2px;}table{width:100%;border-collapse:collapse;margin:8px 0;font-size:13.5pt;break-inside:avoid;}th,td{border:1px solid #94a3b8;padding:5px 7px;text-align:left;vertical-align:top;}th{background:#eff6ff;}section{break-inside:avoid;margin-bottom:10px;}</style>' +
      '</head><body><h1>คู่มือการใช้งานระบบบริหารคำขอจัดอบรม (TWP Training System)</h1>' +
      '<div style="font-size:13pt;color:#475569;margin-bottom:12px;">บริษัท พีดูเอ็ด จำกัด • รุ่น v' + VERSION + ' (' + RELEASE_DATE + ')</div>' +
      buildManualBodyHtml() + '<script>window.onload=function(){setTimeout(function(){window.focus();window.print();},400);};<\/script></body></html>'
    );
    win.document.close();
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  global.TWPUserManual = { VERSION, RELEASE_DATE, open, close, printA4 };
})(window);
