# TWP Training System — Project Status & Handover (SSOT)
> **Entity:** `ENT-TWP` (บริษัท พีดูเอ็ด จำกัด / สำนักพิมพ์ไทยวัฒนาพานิช) | **Version:** **`v1.22.92 (2026-12-29)`** | **Master Standard:** `v2.2.8`

---

## 🗺️ Deployment Location Map (`[DEPLOY-LOCATION-MAP]`)
| องค์ประกอบ | ตำแหน่ง / ที่อยู่ (Zero Secrets) | หมายเหตุ |
|---|---|---|
| **Local Workspace** | `c:\Users\nipon\OneDrive\Test app\Training app` | โฟลเดอร์พัฒนาหลัก (Profile A: Zero-Build HTML5 + Vanilla ES6) |
| **GitHub Pages (Live Frontend)** | `https://doit-on.github.io/twp-training-system/` | หน้าหลัก: `index.html` • ฝ่ายขาย: `sales_request.html` • เช็กชื่อ: `register.html` • ประเมิน/e-Cert: `survey.html` |
| **Upload Staging Folder** | `FOR_GITHUB_UPLOAD/` | ตรง SHA256 100% กับไฟล์ต้นฉบับ (ตรวจสอบผ่าน `node tests/smoke_check.js`) |
| **GAS Web App Endpoint (`Training twp`)** | `https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec` | `Execute as: Me` + `Who has access: Anyone` (Enforced Server-Side Session Token + RBAC) |
| **Google Sheets Database** | Bound Spreadsheet: `Training twp` (Restricted / Private) | ชีตหลัก: `Event_Requests`, `Onsite_Registrations`, `Evaluation_Responses`, `Team_Accounts`, `ECert_Dispatch_Logs`, `Security_Audit_Log`, `Event_Requests_Backup`, `FY2569_TU_Projects` |
| **Google Drive Folders** | `TWP_Exported_Documents/YYYY/MM`, `TWP_Signatures_Vault`, `99_System_Backups/YYYY-MM` | จัดเก็บแบบ Restricted |

---

## 🧯 2-Minute Rollback Playbook (`[ROLLBACK-PLAYBOOK]`)
* **Prior Known-Good Live GAS Version:** `v1.22.91` (`deee4db`, verified ONLINE `HTTP 200`)
* **Prior Known-Good Live Frontend Version:** `v1.22.91` (GitHub Tag `v1.22.91` @ `deee4db`)
* **Target New Bundled Release:** **`v1.22.92 (2026-12-29)`** (Unified Entrance + Sales Intake + Team A Lead Gate + Shared Calendar)
* **ขั้นตอนย้อนกลับภายใน 2 นาที (หากพบปัญหาหลัง Deploy):**
  1. **GAS:** เปิด Apps Script Editor → `Deploy > Manage deployments > Edit (ดินสอ)` → เลือก Version ก่อนหน้า (`v1.22.82`) → กด `Deploy`
  2. **Frontend:** `git revert` หรืออัปโหลดไฟล์ชุดก่อนหน้ากลับ GitHub Pages
  3. **Emergency Kill-Switch:** รันฟังก์ชัน `activateEmergencyLockdown('reason')` ใน Apps Script Editor เพื่อบล็อกการเขียนและเพิกถอน Session ทั้งหมดภายใน 10 วินาที

---

## ✅ [DONE] สถานะงานที่เสร็จสมบูรณ์ล่าสุด
* **`v1.22.92 (2026-12-29)` — Phase 1: Unified Entrance + Sales Intake + ผจก.ธุรการขาย Gate + Shared Calendar:**
  * **Unified Landing Gate (`index.html`):** เปลี่ยนหน้าเข้าสู่ระบบเป็นประตูกลางเดียว **"เข้าสู่ระบบงานอบรม"** กรอก Username/Password ตรงๆ (ตัดการ์ด 1-Click เก่าออก และไม่ขึ้นหน้าแยก "เข้าสู่ระบบฝ่ายขาย")
  * **Role-Based Workspace (`assets/sales_intake_module.js`, `<= 450` lines):** พนักงานขาย (`TEAM_A_MEMBER`) ล็อกอินเข้าเมนู **"พนักงานขายขอจัดอบรม"** ทันที เห็นเฉพาะคำขอตนเอง + **ปฏิทินคิวงานอบรมกลาง** (Read-Only, Server-Side Privacy Scoped แสดงเฉพาะวันที่/จังหวัด/ประเภท/สถานะของงานที่ลงคิวแล้วเพื่อกันวันชนกัน ไม่เห็นงบของคนอื่น)
  * **5 Training Types + Detail Brief + Team A Lead Screening (`backend_code.gs`):** รองรับ Dropdown + ช่องติ๊ก 5 แบบ (`อบรมใหญ่`, `อบรมย่อย`, `อบรมที่โรงเรียน`, `อบรมนักเรียน`, `อบรมอื่นๆ`) + คำอธิบายรายละเอียด ส่งเข้าสถานะ **`WAITING_A_LEAD`** ให้ **ผจก.ธุรการขาย (`TEAM_A_LEAD`)** พิจารณาผ่าน `REVIEW_SALES_INTAKE` (`APPROVE_TO_B` → เข้าคิว `WAITING_B` ปกติ / `RETURN_TO_SALE` / `REJECT`)
* **`v1.22.91 (2026-12-29)` — Master Standard v2.2.8 Full Compliance Pack (14/14 ผ่าน 100%):**
  * **3-Step Cyber Security Shield (`backend_code.gs`):** เพิ่ม `validateUploadPayload_()` (MIME/Extension Allowlist บล็อก `.html/.svg/.js/.exe` + จำกัดขนาด 5 MB), Write Rate Limiting (`30 req/min`), Append-Only `Security_Audit_Log` + Admin Email Alert (`ADMIN_ALERT_EMAIL`), `SYSTEM_LOCKDOWN` Kill-Switch (`activateEmergencyLockdown` / `deactivateEmergencyLockdown` + หมุน `SESSION_SECRET`), `nightlyBackupSheets()` (3-2-1 Backup), และ `nightlySecurityWatchdog()` (ตรวจสิทธิ์ `PRIVATE` + Row-Drop Anomaly)
  * **In-App User Manual + `USER_MANUAL.md` (`[USER-MANUAL-REQUIRED]`):** สร้างโมดูล `assets/user_manual_modal.js` (`125 บรรทัด`) เปิดได้จากปุ่ม `❓ คู่มือการใช้งาน` บนทั้ง `index.html` และ `sales_request.html` พร้อมปุ่มพิมพ์ A4 และไฟล์ `USER_MANUAL.md` 7 หมวดครบชุด
  * **Sync Reminder Popup + Numeric Semver (`[SYNC-REMINDER-POPUP]` + `[SEMVER-COMPARE]`):** อัปเกรด `assets/security_pdpa_guard.js` (`176 บรรทัด`), สร้าง `version.json`, เพิ่มวันที่ ISO `v1.22.91 (2026-12-29)` และเปลี่ยนการเช็กเวอร์ชันใน `sales_request_portal.js` เป็นการเทียบตัวเลข `remote > local`
  * **Governance & Handover:** สร้าง `PROJECT_STATUS.md` พร้อม Deployment Location Map และอัปเดต `AGENTS.md` ให้ตรง Master Standard `v2.2.8`
* **`v1.22.90 (2026-12-24)`:** ปิดช่องโหว่ OWASP Top 10 & PDPA ครบทุกข้อ (Server-Side Session Token + RBAC, SHA-256+Salt + Auto-Upgrade, 5-Strike Brute-Force Lockout + `resetAuthLockout()`, ยกเลิก Quick Login ข้ามรหัส, Formula Injection Guard, Soft-Delete `CANCELLED_DELETED`, CSP Meta Tag ทั้ง 5 หน้า, PDPA Modal + บล็อกเลขบัตรประชาชน 13 หลัก)
* **`v1.22.89 (2026-12-16)`:** ลบรหัสผ่าน Hardcoded 27 จุดออกจาก `index.html`, เลิกส่ง `password` ใน API, เพิ่ม Chunked `CacheService` 60s ลดเวลาโหลด `GET_INITIAL_DATA` จาก ~19.5s → ~2s, ครอบ XSS ตารางแท็บ 7, ล้าง `catch {}` ว่างใน `assets/*.js`, เติม `safe-area-inset` ครบ 5 หน้า
* **`v1.22.88 (2026-12-16)`:** สร้างพอร์ทัลขอจัดอบรมเฉพาะฝ่ายขายแยกอิสระ (`sales_request.html` + `assets/sales_request_portal.js`)
* **`v1.22.85–.87 (2026-12-16)`:** สร้าง Fast Index `data/TWP_Sales_Ledger_2026.json` (`2,001` โรงเรียน, โหลด < 20ms), แก้ความแม่นยำวิเคราะห์ยอดขายแท็บ 7, เชื่อมยอดเช็กชื่อจริง (Option 1 SSOT) ตรงกับรายงานประเมินผล A4, และเพิ่มหน่วย `แห่ง / ท่าน` ชัดเจน

---

## ⚠️ [KNOWN ISSUES] รายการที่ต้องติดตามหลัง Deploy
1. **รอนำขึ้น Production จริง:** ปัจจุบัน GitHub Pages ยังรัน `v1.22.88` และ GAS ยังรัน `v1.22.82` — ต้อง Deploy `backend_code.gs` (`v1.22.91`) + อัปโหลด `FOR_GITHUB_UPLOAD/` (`v1.22.91`) ควบคู่กัน
2. **การตั้งค่า Script Properties & Triggers (ทำครั้งเดียวใน Apps Script Editor):**
   * ตั้ง `ADMIN_ALERT_EMAIL` ใน `Project Settings > Script Properties` เพื่อรับอีเมลแจ้งเตือนความปลอดภัย
   * ตั้ง Time-Driven Trigger รายวันสำหรับ `nightlyBackupSheets` (02:00 น.) และ `nightlySecurityWatchdog` (03:00 น.)
3. **`index.html` Monolith:** คงกฎ Strangler Rule — ห้ามเพิ่มโค้ดใหญ่ลงใน `index.html` โดยตรง ให้แยกฟีเจอร์ใหม่เป็นโมดูลใน `assets/` (`<= 500` บรรทัด) เสมอ

---

## 🎯 [NEXT STEP] ก้าวถัดไป (เฟสพนักงานขาย Team A เข้าขออนุมัติงานอบรม)
1. **Deploy `v1.22.91`** ขึ้น Apps Script (New Version) + GitHub Pages และทดสอบล็อกอิน + วัดความเร็ว `GET_INITIAL_DATA` สด
2. **เปิดบัญชีพนักงานขายทั้ง 13 ท่าน** ใน `Team_Accounts` (`teamRole = TEAM_A_MEMBER`) และแชร์ลิงก์ `sales_request.html` ให้ทีมขายเริ่มส่งคำขอจริง
3. **เฟสถัดไป (ตามความพร้อมของทีมขาย):** เพิ่มฟีเจอร์ย่อยใน `sales_request.html` เช่น คัดลอกคำขอเดิมมาสร้างงานใหม่ (Duplicate Request), แนบไฟล์/รูปสถานที่จัดงานผ่าน Drive Allowlist, ดูบันทึกข้อความ A4 ของคำขอตัวเอง, และเชื่อมหน้าลงทะเบียนออนไลน์ (`apply_prototype.html`) เข้าระบบจริง
