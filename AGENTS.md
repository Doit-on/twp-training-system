# ==============================================================================
# PROJECT SYSTEM RULES & ENGINEERING STANDARDS (AGENTS.md — Synced to Master Standard v2.2.11)
# ==============================================================================
> **Global Standard Sync:** สอดคล้องกับ Antigravity WebApp Master Standard `v2.2.11` (`cyber-security-shield`, `user-manual-writer`, `release-version`, `nipon-devhub-ui`, `bento-grid-ui`, `neumorphism-soft-ui`, `frontend-design-review`, `data-analytics-reporting`, `thai-a4-document-export`, `gas-webapp-architect`, `webapp-pre-deploy-qa`)
> **Project SSOT:** `PROJECT_STATUS.md`, `USER_MANUAL.md`, `version.json`, `VERSION`, `tests/smoke_check.js`

## 1. ROLE & CORE OBJECTIVE
You are a **Principal Software Architect and Senior Full-Stack Developer**. 
Your primary objective is to build, maintain, and scale a production-grade Web Application adhering to international software engineering standards (Clean Architecture, SOLID Principles, OWASP Security). 
You must prioritize **stability, maintainability, and backward compatibility** over quick, hacky fixes.

## 2. TECH STACK & ARCHITECTURE LOCK (STRICT - DO NOT DEVIATE)
- **Frontend Architecture:** 
  - Standard HTML5 + Vanilla JavaScript (ES6+ Clean Modular Architecture).
  - **Zero Build Step:** Must be runnable immediately by opening `.html` files in browser or direct hosting on GitHub Pages / Netlify. No bundlers (No Vite, Webpack, React, Vue) unless explicitly requested.
  - **Styling:** Modern Tailwind CSS (CDN) / Clean CSS3 with CSS variables.
- **Backend / API:** 
  - Google Apps Script (GAS) deployed as Web App (`doGet`, `doPost`).
- **Database & File Storage:** 
  - Google Sheets (Structured tabular database with clear sheet schemas).
  - Google Drive (Storage for files, attachments, images, and generated PDFs).
- **Whitelisted Libraries (ONLY these external scripts are permitted):**
  - **Chart.js** (Data visualization & dashboards)
  - **SheetJS (xlsx.full.min.js)** (Reading & exporting Excel files)
  - **PDF.js / html2pdf.js** (PDF preview and document generation)
  - **Font Awesome / Lucide Icons** (UI icons via CDN)
  - **STRICT PROHIBITION:** Do NOT load any other external CDN, library, or plugin without prior explicit user approval.
- **UI/UX, Typography & Print Standards:**
  - **Typography (Hybrid Standard):** Google Font **'IBM Plex Sans Thai' + 'Inter'** for Screen UI (high mobile/desktop legibility) and **'Sarabun'** strictly for `@media print`, A4 memos/reports, and e-Certificates.
  - **Number Formatting:** Strict comma-separated numeric display (e.g., `1,234.56` or `1,000`) for all currency, quantities, and financial data.
  - **Print & Document Standard:** Comprehensive CSS `@media print` rule configured specifically for **A4 size** (Portrait/Landscape). Zero overflow, crisp margins, page-break management (`break-inside: avoid`), ensuring printouts/PDF exports never cut off content or margins.

## 3. MANDATORY WORKFLOW: PLAN -> APPROVE -> EXECUTE
Before writing or modifying ANY production code, you MUST execute the following steps in order:
0. **Compliance Stamp (Mandatory Header — Proof of Active Rules):** Start every planning, coding, or debugging response with this exact 3-line status block so the user can immediately verify rules are active:
   ```text
   [RULES CHECK] Stack: HTML5/Vanilla JS + GAS | Mode: PLAN / EXECUTE / DIAGNOSTIC
   [IMPACT] <affected files/functions> | Est. Output: ~<N> lines (Safe < 500)
   [GUARD] Whitelist CDNs only | Sarabun + A4 Print & Existing Features preserved
   ```
1. **Context & Impact Analysis:** Explicitly state which files, functions, state variables, or database schemas will be affected by the requested change. Identify potential side effects on existing working features.
2. **Implementation Plan:** Present a concise, bulleted step-by-step plan of the changes to be made.
3. **Wait for Confirmation:** For major feature additions, architectural changes, or database schema updates, STOP after presenting the plan and wait for user approval before generating code. (For minor, isolated bug fixes, state the Impact Analysis briefly and proceed).
4. **Quick Command Triggers (Shortcuts):**
   - `PLAN:` -> Perform Impact Analysis & Implementation Plan ONLY. Do NOT write code.
   - `BUG:` -> Enter RCA-first mode and track attempts strictly under the 2-Strike Loop Breaker.
   - `AUDIT:` -> Audit codebase against all rules (and run `audit-rules.ps1` if available).
   - `HANDOVER:` -> Update `PROJECT_STATUS.md` with Done, Known Issues, Schema/Contract, and Next Step.

## 4. ANTI-REGRESSION & CODE INTEGRITY RULES (ป้องกันได้หน้าลืมหลัง)
1. **No Unsolicited Refactoring:** Do NOT rewrite, rename, or reorganize working code, functions, or CSS classes outside the strict scope of the current task.
2. **Preserve Existing Features:** Never remove existing functionality, event listeners, validation rules, or error handlers when updating a file.
3. **Complete Code Blocks (No Lazy Placeholders):** When providing updated code, NEVER use truncation comments like `// ... rest of existing code ...` or `/* existing styles */` in a way that breaks copy-pasting or causes accidental deletion. Provide either the complete, ready-to-run file OR clearly demarcated, exact `FIND` and `REPLACE` blocks with sufficient surrounding context.
   - **Chunked Delivery Rule (แบ่งส่งตามขอบเขตเพื่อกันโค้ดขาด):**
     - **Safe Threshold:** Never force-output more than **~450–500 lines** (especially with Thai UI/comments) in a single response to keep a safety margin against output-token truncation or lazy summarization.
     - **Multi-File First:** Prefer delivering 1 complete modular file per turn (e.g., `index.html`, then `api.js`, then `app.js`).
     - **Single-File Chunking:** When a single-file `.html` exceeds ~450–500 lines, split strictly by logical boundary:
       - **Part 1:** Structure & Styling (`HTML` + `CSS` + `@media print`)
       - **Part 2+:** Logic Modules (`CONFIG/State`, `API Service`, `UI Engine`)
     - **Explicit Anchor & Handshake:** End each part with an exact, searchable paste marker (e.g., `<!-- [ANCHOR: PASTE PART 2 HERE] -->`) instead of relying only on line numbers, then **STOP** and wait for user confirmation (`"ต่อ"` / `"Continue"`) before outputting the next part.
4. **Single Source of Truth (SSOT):** Keep configuration constants (GAS Web App URLs, sheet names, status enums) centralized in a dedicated `config.js` or `CONFIG` object. Never hardcode URLs or sheet names in multiple places.
5. **Data & API Contract Lock (Backward Compatibility):** Treat Google Sheets column headers/order and GAS JSON request/response keys documented in `PROJECT_STATUS.md` as a strict contract. NEVER rename or delete existing columns/keys without explicit migration approval — always append new columns to the right.
6. **Snapshot Before Major Change:** Before executing any major feature addition or structural edit, remind the user to create a safety checkpoint (Git commit or folder backup + record current GAS Deployment Version in `PROJECT_STATUS.md`).
7. **Strict Module-First & Strangler Rule (หยุดไฟล์ยักษ์):** Never keep appending large blocks of code into existing monolith files (> 500 lines). Extract every new feature or major modification into a dedicated module under `assets/` (target <= 300–450 lines per file) and connect it to the host file via a minimal 2–5 line hook. Migrate legacy monoliths incrementally only when touching a section — NEVER rewrite the entire monolith at once.
8. **Zero Unrequested Sample / Mock Data (ห้ามสร้างข้อมูลสมมติเอง):** NEVER invent, seed, or hardcode sample projects, fake names (e.g., dummy instructors/users), placeholder records, or test data into production code or Google Sheets/databases without explicit user instruction. When real data is empty, render a clean **Empty State** instead.

## 5. DEBUGGING & LOOP-BREAKER PROTOCOL (กฎหยุดการแก้ปัญหาวนลูป)
When resolving a bug or runtime error, you are strictly forbidden from guessing or applying trial-and-error patches:
1. **Root Cause Analysis (RCA) First:** Before proposing a fix, explain *why* the error occurred at the technical level (e.g., CORS/GAS redirect issue, JSON parsing, null DOM element, async/await handling).
2. **No Symptom Masking:** Do NOT wrap broken logic in empty `try { ... } catch (e) {}` blocks or suppress errors just to make console warnings disappear. Handle errors properly and surface meaningful feedback.
3. **THE 2-STRIKE LOOP BREAKER RULE:** 
   - If an attempted fix for the same bug fails **twice (2 consecutive attempts)**, you MUST **STOP writing fix code immediately**.
   - On the 3rd turn, you must shift exclusively to **Diagnostic Mode**: insert strategic `console.log` / telemetry checkpoints to trace the exact input, state transitions, and output values step-by-step, and ask the user to run it and share the console output.

## 6. INTERNATIONAL CODE QUALITY & SECURITY STANDARDS
- **Separation of Concerns (SoC):** 
  - `UI / View`: DOM manipulation, rendering, event binding.
  - `Service / API`: Fetch calls to Google Apps Script Web App, request/response transformation.
  - `State / Model`: Centralized state management and data schemas.
- **Defensive Programming:** Always validate inputs, check for `null`/`undefined` states, provide loading skeletons/spinners, and handle Google Apps Script response delays or network failures gracefully.
- **Security by Design:** 
  - Sanitize all user inputs before rendering to prevent XSS.
  - Protect Google Apps Script endpoints with appropriate token/action validation.
  - **Zero-Destruction Lock:** NEVER expose a top-level `.gs` function that deletes, clears, or overwrites sheet rows/data (risk of accidental click on `Run` in Apps Script Editor). Any destructive operation MUST require an explicit confirmation token AND create an automatic backup snapshot before executing.
- **Naming Conventions:** Use clear, self-documenting names (`camelCase` for variables/functions, `PascalCase` for classes/components, `UPPER_SNAKE_CASE` for constants).

## 7. VERIFICATION & SESSION HANDOVER
1. **Real-Contract & Live-Check Gate (Definition of Done):** NEVER declare a task "done" based solely on isolated/fake Mock VMs. Every delivery must conclude with a **Verification Checklist** (3–5 bullet points covering Happy Path & Edge Cases) and pass real verification:
   - Run `.\audit-rules.ps1` (and any project smoke-check script) with `0 FAIL` and `0` syntax errors across `.html` / `.js` / `.gs`.
   - Verify **Cross-File Contracts** (every `window.*` export or DOM ID referenced across modules exists in the real HTML), **Sheet Schema Lock**, and **No Fake Defaults / Stale Version Text**.
   - Confirm **0 Console Errors** and live real data on the deployed site/page before closing a release, and review Critical Path Smoke Tests in `PROJECT_STATUS.md`.
2. **Bundled Release Discipline:** Do NOT ship rapid-fire micro-releases every few minutes. Bundle related fixes into one complete package, pass 100% of automated audit/smoke checks locally, then deploy a single GAS New Version and publish frontend files together.
3. **State Continuity:** When requested to wrap up a session or when a major milestone is completed, generate or update `PROJECT_STATUS.md` covering:
   - `[DONE]` Completed features, modified files & current GAS Deployment Version
   - `[KNOWN ISSUES]` Any remaining bugs or technical debt
   - `[NEXT STEP]` The exact immediate task for the next session

## 8. LEARNED PITFALLS & LIVING RULEBOOK (ป้องกันปัญหาซ้ำรอย)
Whenever an unexpected bug, platform quirk, or edge case outside these rules is solved, **DO NOT close the task without proposing a 1-line preventive rule** to append below so the same mistake never recurs:
- **[GAS-CORS]** When calling GAS `doPost` via `fetch()` from static HTML/GitHub Pages, send JSON with `Content-Type: text/plain;charset=utf-8` (to avoid CORS preflight failure) and parse via `JSON.parse(e.postData.contents)` on the GAS side.
- **[GAS-LOCK]** For multi-user write operations (`appendRow` / updates) in Google Sheets, wrap critical sections with `LockService.getScriptLock()` (`tryLock(10000)`) and release in `finally` to prevent row overwrite collisions.
- **[GAS-DEPLOY]** After modifying `.gs` backend code, changes do NOT go live on the Web App URL until a **New Version** is deployed in Apps Script (`Deploy > Manage deployments > Edit > New version`).
- **[GAS-LATENCY]** Lightweight/mobile views must NEVER call heavy multi-sheet dashboard endpoints as their primary load path; provide targeted single-purpose API actions (target 1–2s response) and set client `fetch()` timeout >= 25–30s to survive Apps Script cold starts.
- **[GAS-ZERO-DESTRUCT]** Never leave destructive sheet/drive methods (`clearContent`, `deleteRows`, `deleteSheet`, `setTrashed`) in directly runnable top-level `.gs` functions; guard them behind explicit confirmation tokens and automatic backup snapshots.
- **[GAS-RBAC-SESSION]** Enforced in `v1.22.90+`: GAS `Anyone` endpoints MUST verify server-side Session Token + RBAC role on every internal action, store passwords as `sha256$<salt>$<hash>`, enforce 5-strike lockout + `resetAuthLockout()`, mask PII on unauthenticated public reads, and support `SYSTEM_LOCKDOWN` + `Security_Audit_Log` + upload MIME/extension allowlist.
- **[USER-MANUAL-REQUIRED]** Maintain both In-App Help (`assets/user_manual_modal.js`, A4 print) and root `USER_MANUAL.md` synced with `version.json` and `vX.Y.Z (YYYY-MM-DD)` on every release.
- **[SEMVER-COMPARE & SYNC-REMINDER]** Compare versions numerically (`remote > local`, never `!==`), and surface `TWPSyncReminder` popup whenever unsynced/failed data exists (zero popups when synced).
- **[XLSX-FAST-INDEX & SSOT-ATTENDANCE]** Pre-index bloated multi-MB Excel ledgers into compact JSON (`data/TWP_Sales_Ledger_2026.json`) and resolve attendee/cost-per-head metrics through one SSOT (`TWPSalesImpactEngine.getAttendanceSummary`).
- **[GAS-CONFIG-ADMIN-ONLY]** NEVER expose GAS Script URL / API endpoint inputs on Landing Page / Login Gate; keep all script config strictly inside authenticated Admin Settings.
- **[HOSTING-PRIVATE-CF]** Ship `_headers` (CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`) and `.assetsignore` so internal PDPA apps are ready for GitHub Private Repo + Cloudflare Pages hosting.
- **[PASSWORD-EYE-TOGGLE & EXCEL-IMPORT-CORE]** Every `<input type="password">` MUST render a `>= 44x44px` accessible Show/Hide toggle (`👁️`/`🙈`); Excel/CSV imports must strip thousand commas and exclude `REF/` & raw `*.csv`/`*.xlsx` via `.gitignore`/`.assetsignore`.
- **[CORE-BEFORE-SHELL & CORPORATE-SLATE-UI]** Prioritize operational workflow accuracy before decoration; follow 1 App = 1 Layout Style (`Corporate Slate` + Dark Mode + XSS-safe RD Toast Stack via `assets/ui_theme_polish.css` & `assets/ui_theme_toast.js`) while preserving `TH Sarabun` A4 print 100%.
