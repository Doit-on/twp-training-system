# คู่มือเปิดใช้งานจริง (Go-Live Operations, Dry-Run & Cloudflare Migration)
> **ระบบ:** TWP Training System **`v1.22.98 (2027-01-01)`** | **Master Standard:** `v2.2.11` | **หน่วยงาน:** บริษัท พีดูเอ็ด จำกัด (`ENT-TWP`)

---

## ส่วนที่ 1: ตั้งค่า Google Apps Script ครั้งเดียว (ใช้เวลา ~3 นาที)
1. เปิด Apps Script Editor ของชีต **`Training twp`** → วางโค้ดล่าสุดจาก `backend_code.gs` (`v1.22.98`) แล้วกด **Save (`Ctrl+S`)**
2. ตรวจว่าไม่มีฟังก์ชันชั่วคราว `fix13SalesPasswordsAndUnlockOnce` ค้างอยู่ในโปรเจกต์
3. ไปที่ **`Project Settings > Script Properties`** เพิ่มคีย์อีเมลสำหรับแจ้งเตือนอัตโนมัติ (ใส่ได้หลายอีเมลคั่นด้วย `,`):
   * `ADMIN_ALERT_EMAIL` — อีเมลผู้ดูแลระบบ (รับแจ้งเตือนความปลอดภัย + สำรองข้อมูล)
   * `TEAM_A_LEAD_EMAIL` — อีเมล ผจก.ธุรการขาย (รับแจ้งเตือนทันทีเมื่อเซลล์ส่งคำขอ `WAITING_A_LEAD`)
   * `ACADEMIC_TEAM_EMAIL` — อีเมลทีมวิชาการ ทีม B (รับแจ้งเตือนเมื่อ ผจก.ส่งต่อเข้าคิว `WAITING_B` และเมื่อผู้บริหารอนุมัติ)
   * `EXECUTIVE_EMAIL` — อีเมลผู้บริหาร (รับแจ้งเตือนเมื่อทีม B ส่งขออนุมัติ `WAITING_EXEC`)
   * *(ทางเลือกเสริม: หากเพิ่มคอลัมน์ `H` ชื่อ `Email` ในชีต `Team_Accounts` ระบบจะส่งเมลแจ้งพนักงานขายรายบุคคลตอนถูกส่งกลับแก้ไขให้อัตโนมัติด้วย)*
4. เลือกฟังก์ชัน **`setupProductionSecurityAndTriggersOnce`** จากแถบด้านบนแล้วกด **Run** 1 ครั้ง:
   * ติดตั้ง Trigger อัตโนมัติ **`nightlyBackupSheets` (02:00 น.)** และ **`nightlySecurityWatchdog` (03:00 น.)** ทุกวัน
   * ตรวจความพร้อม `SESSION_SECRET` และสรุปจำนวนบัญชีที่เข้ารหัส SHA-256 แล้วใน Execution Log
5. กด **`Deploy > Manage deployments > Edit (ดินสอ) > Version: New version > Deploy`** เพื่อให้ `v1.22.98` ออนไลน์จริง
6. เปลี่ยนรหัสผ่านเริ่มต้นของ 6 บัญชีหลัก (`admin`, `sale.lead`, `acad.lead`, `acad.member`, `exec.lead`, `exec.gm`) ผ่านเมนู **การตั้งค่า Admin > Team Accounts**

---

## ส่วนที่ 2: เช็กลิสต์ซ้อมเดินงานจริงครบวงจร 1 โครงการ (End-to-End Dry Run)
แนะนำให้ซ้อม 1 รอบก่อนประกาศให้พนักงานขายทั้ง 13 ท่านเริ่มใช้งานจริง (ใช้เวลา ~10 นาที):

| ขั้น | ผู้ทดสอบ / บัญชี | สิ่งที่ต้องทำ | เกณฑ์ผ่าน (Pass Criteria) |
|---|---|---|---|
| **1** | พนักงานขาย (`sale.kittisak`) | เข้า `index.html` → กรอกคำขอซ้อม 1 โครงการ (ติ๊กประเภท, เลือกวันที่ชนกับงานเดิมก่อนเพื่อลอง Popup เตือนวันชน, แล้วเปลี่ยนวันใหม่) → กดส่ง | สถานะเป็น `WAITING_A_LEAD`, เห็นการ์ด Role-Based Action 5 ขั้นตอน, **ไม่เห็นงบคนอื่น**, และอีเมลแจ้ง ผจก.ธุรการขาย ถูกส่งออก |
| **2** | ผจก.ธุรการขาย (`sale.lead`) | ล็อกอิน → กด **พรีวิวรายงาน A4** → ลองกด **ส่งกลับแก้ไข** 1 ครั้ง → ให้เซลล์แก้แล้วส่งใหม่ → กด **เห็นชอบส่งต่อทีม B** | งานไหลเข้าสถานะ `WAITING_B` + ขึ้นในปฏิทินคิวงานกลาง + อีเมลแจ้งทีม B |
| **3** | ฝ่ายวิชาการ (`acad.lead`) | รับงานทีม B → ระบุวิทยากร + งบประมาณ → ส่งผู้บริหาร (`WAITING_EXEC`) | สถานะเป็น `WAITING_EXEC` + อีเมลแจ้งผู้บริหาร |
| **4** | ผู้บริหาร (`exec.gm`) | ตรวจสอบรายละเอียด → กด **อนุมัติ (`APPROVED`)** | ออก Token + เอกสาร Memo A4 + อีเมลแจ้งทีม B/ผจก. |
| **5** | ฝ่ายวิชาการ (`acad.lead`) | กด **🛡️ ตรวจความพร้อม E-Cer (Pre-Flight)** → จะขึ้น 🔴 เตือนว่าขาดลายเซ็น → กด **จัดการลายเซ็น** อัปโหลดลายเซ็นวิทยากร + บันทึก → กลับมาดู Pre-Flight | เปลี่ยนเป็น **`🟢 พร้อมแจก QR & e-Certificate (5/5)`** → กด **ทดสอบส่ง E-Cer** เข้าเมลตัวเอง 1 ฉบับ ยืนยันเห็นลายเซ็นวิทยากร + ผู้บริหารครบ |
| **6** | หน้างาน & รายงาน | ลองสแกน `register.html` (เช็กชื่อ) + `survey.html` (ประเมิน 10 ข้อ + รับ e-Cert) → ทีม B ลงค่าใช้จ่ายจริง → เทียบเลขผู้เข้าอบรม & ต้นทุนต่อหัวระหว่าง **รายงาน A4**, **สรุปเงิน 7 หมวด**, และ **แท็บ 7** | ตัวเลขตรงกัน 100% ทุกหน้า + ฟอนต์ A4 เป็น `TH Sarabun` (`บริษัท พีดูเอ็ด จำกัด`) + e-Cert เป็น `สำนักพิมพ์ไทยวัฒนาพานิช` |
| **7** | ปิดการซ้อม (`admin`) | ลบโครงการซ้อมแบบ Soft-Delete (`CANCELLED_DELETED`) | โครงการซ้อมหายจากหน้าจอปกติแต่มี Audit Log ครบ |

---

## ส่วนที่ 3: ย้ายโฮสต์จาก Public GitHub Pages → GitHub Private + Cloudflare Pages (`[HOSTING-PRIVATE-CF]`)
ไฟล์ `_headers` และ `.assetsignore` ถูกเตรียมไว้ในโฟลเดอร์หลักเรียบร้อยแล้ว ทำตาม 4 ขั้นนี้ได้เลย (~5 นาที):
1. **GitHub:** เข้าหน้าตั้งค่า Repo `Doit-on/twp-training-system` → `Settings > Danger Zone > Change repository visibility` → เปลี่ยนเป็น **Private**
2. **Cloudflare Pages:** เข้า `https://dash.cloudflare.com/` → **Workers & Pages > Create > Pages > Connect to Git** → เลือก Repo `twp-training-system`
3. **Build Settings (Zero-Build Profile A):**
   * Production branch: `main`
   * Build command: *(เว้นว่าง)*
   * Build output directory: `/`
   * กด **Save and Deploy** (Cloudflare จะอ่าน `_headers` และ `.assetsignore` อัตโนมัติ ทำให้ `REF/`, `*.xlsx`, `*.csv`, `backend_code.gs` ไม่ถูกเปิดสาธารณะ และเพิ่ม Security Headers ระดับ Server ทันที)
4. **อัปเดตลิงก์กลาง:** นำ URL ใหม่จาก Cloudflare Pages (เช่น `https://twp-training.pages.dev/`) ไปใส่ใน Script Property `WEB_APP_URL` ใน Apps Script และเพิ่มโดเมนใหม่ใน `connect-src` ของ `_headers` / HTML เป็นอันเสร็จสมบูรณ์
