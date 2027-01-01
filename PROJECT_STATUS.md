# TWP Training System — Project Status & Handover (SSOT)
> **Entity:** `ENT-TWP` (บริษัท พีดูเอ็ด จำกัด / สำนักพิมพ์ไทยวัฒนาพานิช) | **Version:** **`v1.22.98 (2027-01-01)`** | **Master Standard:** `v2.2.11`

---

## 🗺️ Deployment Location Map (`[DEPLOY-LOCATION-MAP]`)
| องค์ประกอบ | ตำแหน่ง / ที่อยู่ (Zero Secrets) | หมายเหตุ |
|---|---|---|
| **Local Workspace** | `c:\Users\nipon\OneDrive\Test app\Training app` | โฟลเดอร์พัฒนาหลัก (Profile A: Zero-Build HTML5 + Vanilla ES6 + Tailwind CDN) |
| **GitHub Repo / Pages (Live Frontend)** | `https://github.com/Doit-on/twp-training-system` → `https://doit-on.github.io/twp-training-system/` | หน้าหลัก: `index.html` • ฝ่ายขาย: `sales_request.html` • เช็กชื่อ: `register.html` • ประเมิน/e-Cert: `survey.html` • วิทยากร: `speaker_profile.html` |
| **Cloudflare Pages Readiness (`[HOSTING-PRIVATE-CF]`)** | `_headers` + `.assetsignore` (ใน root) | พร้อมย้ายขึ้น GitHub Private + Cloudflare Pages พร้อม Server HTTP Security Headers ได้ทันที |
| **Upload Staging Folder** | `FOR_GITHUB_UPLOAD/` | ตรง SHA256 100% กับไฟล์ต้นฉบับ (ตรวจสอบผ่าน `node tests/smoke_check.js`) |
| **GAS Web App Endpoint (`Training twp`)** | `https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec` | `Execute as: Me` + `Who has access: Anyone` (Enforced Server-Side Session Token + RBAC; Live GAS `v1.22.94` รองรับ Frontend `v1.22.97` เต็มรูปแบบ) |
| **Google Sheets Database** | Bound Spreadsheet: `Training twp` (Restricted / Private) | ชีตหลัก: `Event_Requests` (48 cols), `Onsite_Registrations`, `Evaluation_Responses`, `Team_Accounts` (6 Core + 13 Sales), `ECert_Dispatch_Logs`, `Security_Audit_Log`, `Event_Requests_Backup`, `FY2569_TU_Projects` |
| **Google Drive Folders** | `TWP_Exported_Documents/YYYY/MM`, `TWP_Signatures_Vault`, `99_System_Backups/YYYY-MM` | จัดเก็บแบบ Restricted |

---

## 🧯 2-Minute Rollback Playbook (`[ROLLBACK-PLAYBOOK]`)
* **Prior Known-Good Live GAS Version:** `v1.22.94` (LIVE & Verified `ONLINE HTTP 200`, `HAS_REQ_LOC: true`, `BUDGET_LEAKED: false`)
* **Prior Known-Good Live Frontend Version:** `v1.22.97` (GitHub Commit `e112902`, Tag `v1.22.97`)
* **Current Bundled Release:** **`v1.22.98 (2027-01-01)`** (e-Cert Pre-Flight Readiness Guard + Full 5-Stage Workflow Email Handoffs + 1-Click Security/Trigger Setup + Go-Live Dry-Run & Cloudflare Playbook)
* **ขั้นตอนย้อนกลับภายใน 2 นาที (หากพบปัญหาหลัง Deploy):**
  1. **GAS:** เปิด Apps Script Editor → `Deploy > Manage deployments > Edit (ดินสอ)` → เลือก Version ก่อนหน้า (`v1.22.94`) → กด `Deploy` *(หมายเหตุ: `v1.22.97` ไม่ได้เปลี่ยน GAS API จึงไม่ต้อง Deploy GAS ใหม่)*
  2. **Frontend:** `git revert HEAD && git push origin main` หรือกลับไปที่ Tag `v1.22.96` (`ff043ed`)
  3. **Emergency Kill-Switch:** รันฟังก์ชัน `activateEmergencyLockdown('reason')` ใน Apps Script Editor เพื่อบล็อกการเขียนและเพิกถอน Session ทั้งหมดภายใน 10 วินาที

---

## ✅ [DONE] สถานะงานที่เสร็จสมบูรณ์ล่าสุด
* **`v1.22.98 (2027-01-01)` — Operational Completeness Pack (Pre-Flight e-Cert + Workflow Email Handoff + 1-Click Trigger Setup + Go-Live Playbook):**
  * **e-Certificate Pre-Flight Readiness Guard (`assets/ecert_preflight_guard.js`, `<= 250` lines):** ตรวจ 5 เกณฑ์จริงก่อนแจก QR (`ชื่อหลักสูตร`, `วันที่/โรงเรียน`, `ลายเซ็นวิทยากรจริง`, `ลายเซ็นผู้บริหารจริง`, `ยอดเช็กชื่อ vs แบบประเมิน`) แสดงป้าย Traffic-Light ใน `#qrModal` และปุ่มเมนู `🛡️ ตรวจความพร้อม E-Cer` พร้อมทางลัดเปิด Signature Studio / ทดสอบส่ง E-Cer
  * **Full Workflow Email Handoffs (`backend_code.gs`):** ขยาย `sendWorkflowEmailNotification()` + `resolveWorkflowRecipients_()` รองรับครบทุกไม้ต่อ (`SALES_INTAKE_WAITING_A_LEAD` → ผจก.ธุรการขาย, `SALES_INTAKE_RETURN_TO_SALE`/`REJECT` → พนักงานขาย, `TEAM_A_CREATED` → ทีม B, `TEAM_B_APPROVED` → ผู้บริหาร, `EXEC_APPROVED`/`REJECTED` → ทีม B & ผจก.) พร้อม `escapeHtmlEmail_()` กัน XSS ในอีเมล
  * **1-Click Production Security & Daily Trigger Setup (`setupProductionSecurityAndTriggersOnce()`):** ติดตั้ง Trigger รายวัน `nightlyBackupSheets` (02:00 น.) & `nightlySecurityWatchdog` (03:00 น.) แบบ Idempotent + ตรวจความพร้อม `SESSION_SECRET`, `Team_Accounts` SHA-256 และอีเมล Script Properties
  * **Go-Live Playbook (`GO_LIVE_OPERATIONS_CHECKLIST.md`):** คู่มือตั้งค่า GAS, เช็กลิสต์ซ้อมเดินงานจริง 7 ขั้น (Dry Run), และคู่มือย้ายจาก GitHub Pages → GitHub Private + Cloudflare Pages
* **`v1.22.97 (2027-01-01)` (Commits `8fa9964` + `e112902`) — Master Standard `v2.2.11` Compliance + Corporate Slate Enterprise UI Polish:**
  * **RD `v2.2.11` Governance & Hosting Security:** เพิ่ม `_headers` (Cloudflare Pages Security Headers: CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `HSTS`), `.assetsignore` (กัน `REF/`, `*.xlsx`, `*.csv`, `tests/`, `backend_code.gs` หลุดขึ้นเว็บ), อัปเดต `.gitignore` + `AGENTS.md` + `version.json` เป็น `v2.2.11` และเพิ่มเกตตรวจอัตโนมัติใน `tests/smoke_check.js`
  * **Corporate Slate UI & Anti-AI-Slop (`assets/ui_theme_polish.css`):** ปรับพื้นผิวเป็น Layered 1px Surfaces เรียบคม ลดเงา 3D/แถวตารางกระเด้ง (`scale`) ลบแสงฟุ้ง `blur-3xl` และเอฟเฟกต์กระพริบ `animate-pulse` บน Landing Page พร้อมปรับโทนปุ่มเป็น Corporate Slate + TWP Blue (`#08539E`)
  * **Dark Mode + XSS-Safe RD Toast Stack (`assets/ui_theme_toast.js`):** เพิ่มปุ่มสลับโหมดสว่าง/มืด (`light`/`dark`, จำค่าใน `localStorage`, คง A4 Print & e-Cert ขาว-ดำ `TH Sarabun` 100%) และอัปเกรด `showAlert()` ทั้งแอปให้แสดงผ่าน Stacked RD Toast (`.textContent` 100%, ปุ่มปิด `>= 44px`, กด `Esc` ปิดได้, รองรับ `safe-area-inset-bottom`)
* **`v1.22.96 (2026-12-29)` (Commit `ff043ed`):** เพิ่ม `https://cdnjs.cloudflare.com https://cdn.jsdelivr.net` ใน CSP `connect-src` ทั้ง 5 หน้า HTML ปิด Console Error `.js.map` บนโหมดจำลองมือถือ DevTools เป็น 0 Error
* **`v1.22.95 (2026-12-29)` (Commit `2dda448`):** สร้าง Unified Thai BE/CE Date Engine (`getBangkokToday`, `normalizeDateIsoCe`, `formatThaiDateBE`) รองรับวัน พ.ศ./ค.ศ. ปนกันใน Sheet + Dropdown ปี พ.ศ. อัตโนมัติและปุ่ม "วันนี้" รองรับการขึ้นปีใหม่
* **`v1.22.94 (2026-12-29)` (Commit `0fe060c` + GAS LIVE `v1.22.94`):** ตัด Dropdown ซ้ำซ้อนเหลือ Checkbox 5 แบบ, สร้าง `assets/sales_intake_modals.js` (พรีวิวรายงาน A4 Popup + Popup แจ้งเตือนวันชนแสดงหัวข้อ/ผู้ขอ/สถานที่ + การ์ด Role-Based Action Stepper 5 ขั้นตอน)
* **`v1.22.93 (2026-12-29)` (Commit `ebafe3d`):** เพิ่มปุ่มตาดูรหัสผ่าน `👁️` อัตโนมัติ (`[PASSWORD-EYE-TOGGLE]`) และสร้างบัญชีพนักงานขายรายบุคคลทั้ง 13 ท่าน (`USR-101`..`USR-113`) ใน `Team_Accounts` แบบ SHA-256+Salt พร้อมทดสอบล็อกอินสดผ่าน 100%
* **`v1.22.92 (2026-12-29)` (Commit `dd23e36`):** Phase 1 Unified Entrance **"เข้าสู่ระบบงานอบรม"** + โมดูล `assets/sales_intake_module.js` + ด่านกลั่นกรอง `WAITING_A_LEAD` (`REVIEW_SALES_INTAKE`) + ปฏิทินคิวงานกลางแบบ Server-Side Privacy Scoped
* **`v1.22.91 (2026-12-29)`:** ผ่าน Master Standard `v2.2.8` (14/14), 3-Step Cyber Security Shield (`validateUploadPayload_`, Rate Limit, `Security_Audit_Log`, `SYSTEM_LOCKDOWN`, Nightly Backup & Watchdog), In-App Manual (`assets/user_manual_modal.js`) + `USER_MANUAL.md`, `TWPSyncReminder`, และ Numeric Semver
* **`v1.22.85–.90`:** Fast Index `TWP_Sales_Ledger_2026.json` (`2,001` โรงเรียน < 20ms), SSOT Attendance Parity, OWASP Top 10 & PDPA Hardening, 60s `CacheService`, Soft-Delete `CANCELLED_DELETED`

---

## ⚠️ [KNOWN ISSUES] รายการดูแลฝั่ง Admin (Apps Script Editor)
1. **Script Properties & Triggers (ตั้งครั้งเดียวใน Apps Script Editor):**
   * ตรวจว่าลบฟังก์ชันชั่วคราว `fix13SalesPasswordsAndUnlockOnce` ออกจาก Apps Script Editor แล้ว
   * ตั้ง `ADMIN_ALERT_EMAIL` ใน `Project Settings > Script Properties` และตั้ง Time-Driven Trigger รายวันสำหรับ `nightlyBackupSheets` (02:00 น.) และ `nightlySecurityWatchdog` (03:00 น.)
   * เปลี่ยนรหัสผ่านเริ่มต้นของ 6 บัญชีหลัก (`admin`, `sale.lead`, `acad.lead`, `acad.member`, `exec.lead`, `exec.gm`) เป็นรหัสใช้งานจริง
2. **`index.html` Monolith:** คงกฎ Strangler Rule — แยกฟีเจอร์/CSS/JS ใหม่เป็นโมดูลใน `assets/` (`<= 500` บรรทัด) เสมอ

---

## 🎯 [NEXT STEP] แผนพัฒนาต่อ (เมื่อผู้ใช้พร้อม)
1. **Cloudflare Pages Migration (`[HOSTING-PRIVATE-CF]`):** ย้าย Repo เป็น Private และผูก Cloudflare Pages (ไฟล์ `_headers` และ `.assetsignore` พร้อมแล้ว)
2. **Phase 1.5 Sales Intake:** คัดลอกคำขอเดิม (Duplicate), แนบรูปสถานที่ผ่าน Drive Allowlist, อีเมลแจ้งเตือนอัตโนมัติ (`MailApp`) เมื่อมีคำขอใหม่หรือส่งกลับแก้ไข
3. **Phase 2 Online Registration:** เชื่อมต้นแบบ `apply_prototype.html` เข้าระบบจริงสำหรับลงทะเบียนผ่าน QR โดยไม่ต้องอัปโหลด Excel
