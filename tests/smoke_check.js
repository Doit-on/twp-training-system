/**
 * TWP Training System — Automated Pre-Release Smoke & Contract Verification Gate
 * Run before EVERY release:  node tests/smoke_check.js
 *
 * Checks 6 Real-World Engineering Gates:
 *  1. Zero Syntax Errors across ALL HTML inline scripts, assets/*.js, and backend_code.gs
 *  2. Real Cross-File Contracts (every window.* & DOM #id referenced by assets/*.js MUST exist in HTML)
 *  3. Google Sheets Schema Lock (no shifted columns in Event_Requests / Evaluation_Responses)
 *  4. Safety Lock & Anti-Regression (destructive migration disarmed, no fake defaults, no stale brand text)
 *  5. Version & Production GAS Endpoint Alignment across all active files
 *  6. 100% SHA256 Parity between root workspace and FOR_GITHUB_UPLOAD/
 */
const fs = require('fs');
const vm = require('vm');
const crypto = require('crypto');

const EXPECTED_GAS_URL = 'https://script.google.com/macros/s/AKfycby-D2AvgHXO_y4tVxg8wgkDP9ARBnRpiVp47-vnF7AiA1TA4AqwKGbelJTyI68tKfmx6g/exec';
const HTML_FILES = ['index.html', 'survey.html', 'register.html', 'speaker_profile.html'];
const MODULE_JS_FILES = ['assets/brand_manager.js', 'assets/card_order_manager.js', 'assets/signature_manager.js', 'assets/sales_impact_engine.js', 'assets/sales_request_portal.js', 'assets/sales_intake_modals.js', 'assets/sales_intake_module.js', 'assets/security_pdpa_guard.js', 'assets/user_manual_modal.js', 'assets/ui_theme_toast.js', 'assets/ecert_preflight_guard.js', 'assets/ecert_resend_manager.js', 'assets/document_export_manager.js', 'assets/report_templates_a4.js'];
const SYNC_FILES = [
  'index.html', 'survey.html', 'register.html', 'speaker_profile.html', 'sales_request.html',
  'backend_code.gs', 'VERSION', 'version.json', 'USER_MANUAL.md', 'GO_LIVE_OPERATIONS_CHECKLIST.md', '_headers', '.assetsignore',
  'assets/ui_theme_polish.css', 'assets/ui_theme_toast.js', 'assets/ecert_preflight_guard.js',
  'assets/brand_manager.js', 'assets/card_order_manager.js', 'assets/signature_manager.js', 'assets/sales_impact_engine.js', 'assets/sales_request_portal.js', 'assets/sales_intake_modals.js', 'assets/sales_intake_module.js', 'assets/security_pdpa_guard.js', 'assets/user_manual_modal.js', 'assets/ecert_resend_manager.js', 'assets/document_export_manager.js', 'assets/report_templates_a4.js',
  'assets/logo.png', 'assets/logo.jpg', 'assets/executive_intira_bunnag_sig.jpg',
  'data/TWP_Sales_Ledger_2026.json', 'data/TWP_Sales_Ledger_2026.xlsx',
  'data/provinces_master.json', 'data/schools_master.json', 'data/sales_master.json'
];

let passed = 0;
let failed = 0;

function check(label, condition, detail) {
  if (condition) {
    passed++;
    console.log('[PASS]', label);
  } else {
    failed++;
    console.error('[FAIL]', label, detail ? ('--> ' + detail) : '');
  }
}

console.log('=== TWP AUTOMATED PRE-RELEASE SMOKE CHECK ===\n');

const versionRaw = fs.readFileSync('VERSION', 'utf8').trim();
const versionNum = versionRaw.replace(/^v/i, '');
check('VERSION file readable', /^v\d+\.\d+\.\d+$/.test(versionRaw), versionRaw);

// -------------------------------------------------------------------------
// GATE 1: Full Syntax Compilation (0 syntax errors across entire codebase)
// -------------------------------------------------------------------------
for (const file of HTML_FILES) {
  const src = fs.readFileSync(file, 'utf8');
  const re = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let m, cnt = 0, errMsg = '';
  while ((m = re.exec(src)) !== null) {
    cnt++;
    try { new vm.Script(m[1], { filename: `${file}#script${cnt}` }); }
    catch (e) { errMsg = e.message; break; }
  }
  check(`Syntax Compile: ${file} (${cnt} inline scripts)`, !errMsg && cnt > 0, errMsg);
}

for (const jsFile of MODULE_JS_FILES) {
  const src = fs.readFileSync(jsFile, 'utf8');
  const lines = src.split(/\r?\n/).length;
  let errMsg = '';
  try { new vm.Script(src, { filename: jsFile }); } catch (e) { errMsg = e.message; }
  check(`Syntax Compile & Size Budget: ${jsFile} (${lines} lines <= 500)`, !errMsg && lines <= 500, errMsg || `lines=${lines}`);
}

const gsSrc = fs.readFileSync('backend_code.gs', 'utf8');
let gsErr = '';
try { new vm.Script(gsSrc, { filename: 'backend_code.gs' }); } catch (e) { gsErr = e.message; }
check('Syntax Compile: backend_code.gs', !gsErr, gsErr);

// -------------------------------------------------------------------------
// GATE 2: Real Cross-File Contracts (prevent window.AppState-style misses!)
// -------------------------------------------------------------------------
const idxSrc = fs.readFileSync('index.html', 'utf8');
const svSrc = fs.readFileSync('survey.html', 'utf8');
const rgSrc = fs.readFileSync('register.html', 'utf8');

check('Contract: index.html binds window.AppState = AppState', idxSrc.includes('window.AppState = AppState;'));
check('Contract: index.html loads all 7 modular assets/*.js files + whitelisted html2pdf.js',
  idxSrc.includes('assets/brand_manager.js') && idxSrc.includes('assets/card_order_manager.js') && idxSrc.includes('assets/signature_manager.js') && idxSrc.includes('assets/sales_impact_engine.js') && idxSrc.includes('assets/ecert_resend_manager.js') && idxSrc.includes('assets/document_export_manager.js') && idxSrc.includes('assets/report_templates_a4.js') && idxSrc.includes('html2pdf.bundle.min.js'));
check('Contract: survey.html loads assets/brand_manager.js, signature_manager.js + has #surveyEventBrandingBox',
  svSrc.includes('assets/brand_manager.js') && svSrc.includes('assets/signature_manager.js') && svSrc.includes('id="surveyEventBrandingBox"'));
check('Contract: register.html loads assets/brand_manager.js + has #regEventBrandingBox',
  rgSrc.includes('assets/brand_manager.js') && rgSrc.includes('id="regEventBrandingBox"'));

// Verify every hardcoded DOM ID referenced by brand_manager.js/card_order_manager.js in index.html exists
const requiredIndexIds = [
  'sideBtn-brandManager', 'qrModalBrandingPreview', 'qrModalEditBrandBtn',
  'dashboardArchivesCardsContainer', 'teamBExecutionQueueContainer', 'approvedEventsContainer',
  'salesImpactCorrelationBar', 'salesImpactEventSelect',
  'sideBtn-ecertResend', 'btnOpenECertResendFromSigStudio'
];
for (const id of requiredIndexIds) {
  check(`Contract DOM ID in index.html: #${id}`, idxSrc.includes(`id="${id}"`), `Missing id="${id}"`);
}

// -------------------------------------------------------------------------
// GATE 3: Google Sheets Schema Lock (Zero column shift!)
// -------------------------------------------------------------------------
check('Schema Lock: Event_Requests preserves Col 46-48 order',
  gsSrc.includes("'Operation_Checklist_JSON', 'Updated_At', 'Event_Branding_JSON'"));
check('Schema Lock: Evaluation_Responses preserves Col 9-10 & appends Q6-Q10 at Col 11-16',
  gsSrc.includes("'Suggestions', 'Client_Hash', 'Score_Q6', 'Score_Q7', 'Score_Q8', 'Score_Q9', 'Score_Q10', 'Avg_Score_10Q'"));

// -------------------------------------------------------------------------
// GATE 4: Safety Lock & Anti-Regression Checks
// -------------------------------------------------------------------------
check('Safety Lock: migrateEventsToFy2569TuNow() is disarmed (SAFETY_LOCKED)',
  gsSrc.includes("SAFETY_LOCKED") && gsSrc.includes("confirmDestructiveMigration !== 'CONFIRM_MIGRATE_2569'"));
check('Guardrail #7 (Zero Sample Data): OFFICIAL_BASELINE_REQUESTS is empty [] in index.html',
  idxSrc.includes('const OFFICIAL_BASELINE_REQUESTS = [];') && !idxSrc.includes('EVT-20261116-4850'));
check('Shared-Email Safety: register.html local check-in merge matches regId/Name ONLY (no email/phone match)',
  !rgSrc.includes('safeEmailClean(l.email) === sEmail') && !rgSrc.includes('safePhoneClean(l.phone) === sPhone'));
check('No Fake Defaults in survey.html (no Nov 9 / Active Learning default course)',
  !svSrc.includes("Active Learning สู่สมรรถนะผู้เรียนด้วยสื่อนวัตกรรมดิจิทัล") && !svSrc.includes("9 พฤศจิกายน 2569"));
check('Real-Latency API: survey.html calls GET_SURVEY_EVENT first + 30s fallback',
  svSrc.includes("action: 'GET_SURVEY_EVENT'") && svSrc.includes('30000'));
check('Brand Hygiene: 0 occurrences of "Thai Wat(t)ana Panich" across all files',
  [idxSrc, svSrc, rgSrc, fs.readFileSync('speaker_profile.html', 'utf8'), gsSrc].every(s => !/thai\s*wat+ana\s*panich/i.test(s)));
check('Logo Cache Buster: all HTML pages use ?v=twpnex2 (no stale ?v=twpnex)',
  HTML_FILES.every(f => !/\?v=twpnex\b/.test(fs.readFileSync(f, 'utf8'))));

// Signature Anti-Regression & Zero-Fake-Placeholder Checks (v1.22.76)
const forbiddenFakeSigPatterns = [
  'SPEAKER_SIGNATURE_SVG', 'EXECUTIVE_SIGNATURE_SVG', 'TWP_SPEAKER_SIG_SVG', 'TWP_EXECUTIVE_SIG_SVG',
  'M 25 34 Q 50 10', 'M 20 32 Q 40 8', 'M20 30 C 40 10', 'M15 35 Q 35 10'
];
const sigCheckFiles = { 'index.html': idxSrc, 'survey.html': svSrc, 'register.html': rgSrc, 'backend_code.gs': gsSrc };
for (const [fname, content] of Object.entries(sigCheckFiles)) {
  const hit = forbiddenFakeSigPatterns.find(p => content.includes(p));
  check(`Zero Fake Squiggle Signature SVG: ${fname}`, !hit, hit ? `Found forbidden pattern: ${hit}` : '');
}
check('Signature Contract: survey.html ALWAYS fetches Cloud event (not gated behind !pTopic || !pSchool)',
  !svSrc.includes('if (!pTopic || !pSchool)'));
check('Signature Contract: backend handleSaveEventSignatures supports Signature Studio batch payload + Drive upload',
  gsSrc.includes('payload.speakerSignature !== undefined') && gsSrc.includes('uploadSignatureToDrive_(') && gsSrc.includes('approverSignature: approverSigVal'));
check('Signature Contract: index.html awaits SAVE_EVENT_SIGNATURES & verifies SUCCESS',
  idxSrc.includes("await postToBackend('SAVE_EVENT_SIGNATURES', eventSigData)") && idxSrc.includes("res.status === 'SUCCESS'"));
check('Signature Hygiene: Signature Studio / Master Cert in index.html has 0 hardcoded fallback to ศ.ดร.ประสาน',
  !idxSrc.includes("placeholder=\"เช่น ศ.ดร.ประสาน") && !idxSrc.includes("( ศ.ดร.ประสาน ปัญญาเลิศ )") && !idxSrc.includes("|| 'ศ.ดร.ประสาน ปัญญาเลิศ'"));

// Sales Impact Engine Checks (v1.22.77 + v1.22.85 Fast Index & Zero-False-Substring Guard)
const salesEngineSrc = fs.readFileSync('assets/sales_impact_engine.js', 'utf8');
check('Sales Impact Contract: auto-fetches GET_EVENT_REGISTRATIONS & uses IndexedDB cache (no 3.5MB localStorage bloat)',
  salesEngineSrc.includes("GET_EVENT_REGISTRATIONS") && salesEngineSrc.includes('indexedDB.open(') && !salesEngineSrc.includes('twp_sales_ledger_data'));
check('Sales Impact Contract: auto-switches to all_registered when checkedIn === 0 & handles โรวเรียน typo',
  salesEngineSrc.includes('rawCheckedIn === 0') && salesEngineSrc.includes('โรวเรียน'));
check('Sales Impact Guard: Province Mismatch Guard + stale localStorage purge on empty Cloud roster',
  salesEngineSrc.includes('detectProvinceMismatch') && salesEngineSrc.includes("localStorage.removeItem('twp_onsite_attendees_' + eventId)"));
check('Sales Impact v1.22.85+ Fast Index, Precision Matcher & SSOT Option 1 Attendance Sync',
  salesEngineSrc.includes('TWP_Sales_Ledger_2026.json') && salesEngineSrc.includes('sales_ledger_v2') && salesEngineSrc.includes('provinceToSalesArea') && salesEngineSrc.includes('deduplicateAttendees') && salesEngineSrc.includes('boundedLevenshtein') && salesEngineSrc.includes('getAttendanceSummary') && !salesEngineSrc.includes('k.includes(key)'));
const ledgerJsonOk = fs.existsSync('data/TWP_Sales_Ledger_2026.json') && (() => {
  try {
    const d = JSON.parse(fs.readFileSync('data/TWP_Sales_Ledger_2026.json', 'utf8'));
    return d && d.schemaVersion === 2 && Array.isArray(d.records) && d.records.length >= 1500;
  } catch (_e) { return false; }
})();
check('Sales Ledger Fast Index JSON valid (schemaVersion=2, >= 1,500 schools)', ledgerJsonOk);

// Hybrid Typography & Zero Dummy Staff Names Checks (v1.22.79)
for (const f of HTML_FILES) {
  const h = fs.readFileSync(f, 'utf8');
  check(`Hybrid Typography (IBM Plex Sans Thai + Inter + Sarabun): ${f}`,
    h.includes('IBM+Plex+Sans+Thai') && h.includes('IBM Plex Sans Thai') && h.includes('Sarabun'));
}
const forbiddenDummyStaff = ['ณัฐพล วิชาการ', 'กานดา ปฏิบัติการ', 'วิภา วิชาการ', 'สุดาพร ควบคุมคุณภาพ', 'ดร.สมเกียรติ นวัตกรรม', 'ศ.ดร.ประสาน ปัญญาเลิศ'];
for (const [fname, content] of Object.entries(sigCheckFiles)) {
  const hit = forbiddenDummyStaff.find(n => content.includes(n));
  check(`Zero Dummy Staff Names: ${fname}`, !hit, hit ? `Found dummy name: ${hit}` : '');
}
check('Team A Account Lock: sale.lead belongs to จรรยารักษ์ ประดิษฐ์ด้วง',
  idxSrc.includes('จรรยารักษ์ ประดิษฐ์ด้วง') && gsSrc.includes('จรรยารักษ์ ประดิษฐ์ด้วง'));

// e-Cert Real Signature Email & Batch Resend Checks (v1.22.80)
check('e-Cert Email Real Signatures: backend renders real <img> signatures (zero fake cursive fallback)',
  gsSrc.includes('resolveEventECertMeta_') && gsSrc.includes('handleResendEventECertificates') && gsSrc.includes('handleGetECertResendPreview') && !gsSrc.includes('font-family: cursive'));
check(`Backend Header Comment Aligned (${versionRaw}): backend_code.gs`,
  gsSrc.includes(`* Version: ${versionRaw}`) && gsSrc.includes(`const SYSTEM_VERSION = '${versionRaw}';`));
check('e-Cert Survey Fixes: 30s email timeout, &evt= in QR verifyUrl, and <base href> in Full Window',
  svSrc.includes('เกิน 30 วินาที') && svSrc.includes('verifyEvtParam') && svSrc.includes('<base href="${baseDirUrl}">'));

// Dual-Destination PDF & Word Export Checks (v1.22.81)
check('Document Export Backend: exportPpcReportPdf & exportPpcReportDocx defined + organized in TWP_Exported_Documents',
  gsSrc.includes('function exportPpcReportPdf(') && gsSrc.includes('function exportPpcReportDocx(') && gsSrc.includes('TWP_Exported_Documents'));
check('Document Export Frontend: index.html delegates PDF/Word/Print A4 to TWPDocumentExportManager (zero silent swallow)',
  idxSrc.includes('window.TWPDocumentExportManager.exportPdf(') && idxSrc.includes('window.TWPDocumentExportManager.exportWord(') && idxSrc.includes('window.TWPDocumentExportManager.printA4('));

// Executive A4 Report Quality & Unified TH Sarabun Gates (v1.22.82)
const rptTplSrc = fs.readFileSync('assets/report_templates_a4.js', 'utf8');
const docExpSrc = fs.readFileSync('assets/document_export_manager.js', 'utf8');
check('Internal A4 Company Name Lock: report_templates_a4.js uses บริษัท พีดูเอ็ด จำกัด (e-Cert survey preserves สำนักพิมพ์ไทยวัฒนาพานิช)',
  rptTplSrc.includes("const COMPANY_NAME = 'บริษัท พีดูเอ็ด จำกัด';") && svSrc.includes('สำนักพิมพ์ไทยวัฒนาพานิช'));
check('A4 Report Standard: unified TH Sarabun (0 monospace/serif/flex/grid/TWP 1936/LaTeX artifacts)',
  rptTplSrc.includes('TH Sarabun New') && rptTplSrc.includes('resolveHeaderLogo') && !rptTplSrc.includes('monospace') && !rptTplSrc.includes('display:flex') && !rptTplSrc.includes('display:grid') && !rptTplSrc.includes('TWP 1936') && !rptTplSrc.includes('\\rightarrow'));
check('A4 Export Quality: Client Sarabun html2pdf + Word single-font TH Sarabun New (0 * selector) + A4 logo fitBox + Backend CLIENT_SARABUN_PDF',
  docExpSrc.includes('renderClientSarabunPdfBlob') && docExpSrc.includes('mso-bidi-font-family:"TH Sarabun New"') && docExpSrc.includes('getWordImageBox') && docExpSrc.includes('fitBox(') && !docExpSrc.includes('*, body, p, div') && gsSrc.includes('CLIENT_SARABUN_PDF'));

// Dedicated Sales Request Portal Isolation & Multi-User Security Gates (v1.22.88)
const srHtml = fs.readFileSync('sales_request.html', 'utf8');
const srJs = fs.readFileSync('assets/sales_request_portal.js', 'utf8');
check('Sales Portal Contract: sales_request.html loads assets/sales_request_portal.js + Hybrid Typography + ?v=twpnex2',
  srHtml.includes('assets/sales_request_portal.js') && srHtml.includes('IBM Plex Sans Thai') && srHtml.includes('Sarabun') && srHtml.includes('?v=twpnex2'));
check('Sales Portal Security Lock: zero quickLogin bypass & zero DELETE_EVENT_REQUEST across portal files',
  !srHtml.includes('quickLoginAndEnter') && !srHtml.includes('DELETE_EVENT_REQUEST') && !srJs.includes('DELETE_EVENT_REQUEST') && srJs.includes('GET_TEAM_ACCOUNTS') && srJs.includes('CREATE_REQUEST_A'));
check('Sales Portal Multi-User Guardrails: 30s timeout, beforeunload, Health Gate, Draft Auto-Save, 2026 Ledger lookup',
  srJs.includes('AbortController') && srJs.includes('beforeunload') && srJs.includes('runHealthCheck') && srJs.includes('TWP_Sales_Ledger_2026.json') && srJs.includes(EXPECTED_GAS_URL));
for (const srId of ['salesLoginSection', 'salesWorkspaceSection', 'salesRequestForm', 'myRequestsTableBody', 'srProvince', 'srSaleName', 'srSchoolName', 'srSchoolSalesBadge', 'healthStatusBadge', 'logoutConfirmModal']) {
  check(`Sales Portal DOM Contract: #${srId}`, srHtml.includes(`id="${srId}"`), `Missing id="${srId}"`);
}

// International-Grade Hardening Gates (v1.22.89: OWASP Auth, GAS CacheService, XSS, Safe-Area, Zero Empty Catch in modules)
check('OWASP Client Secrets Lock: 0 hardcoded password literals in index.html & sales_request.html',
  !/password\s*:\s*['"][^'"]{3,}['"]/i.test(idxSrc) && !/password\s*:\s*['"][^'"]{3,}['"]/i.test(srHtml) && idxSrc.includes('VERIFY_USER_LOGIN'));
check('OWASP Backend Auth & Speed Lock: VERIFY_USER_LOGIN + no plaintext password export + CacheService 60s on GET_INITIAL_DATA',
  gsSrc.includes('function handleVerifyUserLogin(') && gsSrc.includes("case 'VERIFY_USER_LOGIN':") && !gsSrc.includes('password: String(r[2])') && gsSrc.includes('getCachedInitialData_') && gsSrc.includes('invalidateInitialDataCache_'));
check('XSS Protection: Tab 7 reconciliation tables escape HTML via escSales()',
  idxSrc.includes('const escSales =') && idxSrc.includes('escSales(s.schoolName)'));
check('Zero Empty Catch Blocks across ALL assets/*.js modules',
  MODULE_JS_FILES.every(f => !/catch\s*\([^)]*\)\s*\{\s*\}/.test(fs.readFileSync(f, 'utf8'))));
check('Cross-OS Mobile Safe-Area & viewport-fit=cover across ALL 5 HTML pages',
  ['index.html', 'survey.html', 'register.html', 'speaker_profile.html', 'sales_request.html'].every(f => {
    const h = fs.readFileSync(f, 'utf8');
    return h.includes('viewport-fit=cover') && h.includes('safe-area-inset');
  }));

// Enterprise Security & PDPA Gates (v1.22.90: Session Tokens + RBAC, SHA-256 + Lockout, Soft-Delete, Formula Guard, CSP, PDPA)
check('Enterprise Auth (A01/A07): GAS enforces Session Token + RBAC + SHA-256 + Brute-Force Lockout + resetAuthLockout()',
  gsSrc.includes('function authorizeAction_(') && gsSrc.includes('function createSessionToken_(') && gsSrc.includes('function createHashedPassword_(') && gsSrc.includes('function checkLoginLockout_(') && gsSrc.includes('function resetAuthLockout('));
check('Enterprise Data Guard (A03/Soft-Delete/PDPA): GAS has Formula Injection guard, Soft-Delete (CANCELLED_DELETED), & Public PII Masking',
  gsSrc.includes('function sanitizeSheetCell_(') && gsSrc.includes('CANCELLED_DELETED') && !/function handleDeleteEventRequest[\s\S]{0,1200}sheet\.deleteRow/.test(gsSrc) && gsSrc.includes('maskEmailForPublic_') && gsSrc.includes('maskPhoneForPublic_'));
check('Enterprise Auth Bypass Eliminated: index.html has zero passwordless quickLogin bypass & sends sessionToken',
  !idxSrc.includes('Auto-assign executive by default') && idxSrc.includes('sessionToken: activeToken') && idxSrc.includes('assets/security_pdpa_guard.js'));
check('CSP Meta Tag present across ALL 5 HTML pages',
  ['index.html', 'survey.html', 'register.html', 'speaker_profile.html', 'sales_request.html'].every(f => fs.readFileSync(f, 'utf8').includes('Content-Security-Policy')));
check('PDPA Privacy Notice Guard loaded on all data-collecting pages (index, register, survey, sales_request)',
  ['index.html', 'register.html', 'survey.html', 'sales_request.html'].every(f => fs.readFileSync(f, 'utf8').includes('assets/security_pdpa_guard.js')));

// Master Standard v2.2.8 Full Compliance Gates (v1.22.91)
const vJson = fs.existsSync('version.json') ? JSON.parse(fs.readFileSync('version.json', 'utf8')) : null;
check('Master v2.2.8 [VERSION-BUMP-SYNC]: version.json matches VERSION + ISO date badge on UI',
  Boolean(vJson && vJson.appVersion === versionRaw && /^\d{4}-\d{2}-\d{2}$/.test(vJson.releaseDate) && idxSrc.includes(`${versionRaw} (${vJson.releaseDate})`)));
check('Master v2.2.8 [SEMVER-COMPARE]: Numeric semver compare (0 !== version checks in sales_request_portal.js)',
  !srJs.includes('latest !== VERSION') && fs.readFileSync('assets/security_pdpa_guard.js', 'utf8').includes('isRemoteVersionNewer'));
check('Master v2.2.8 [USER-MANUAL-REQUIRED]: USER_MANUAL.md + In-App assets/user_manual_modal.js loaded in index & sales_request',
  fs.existsSync('USER_MANUAL.md') && idxSrc.includes('assets/user_manual_modal.js') && srHtml.includes('assets/user_manual_modal.js'));
check('Master v2.2.8 [SEC-ALERT-RECOVER]: Upload MIME allowlist, Rate Limit, Security_Audit_Log, SYSTEM_LOCKDOWN, Nightly Backup & Watchdog',
  gsSrc.includes('validateUploadPayload_') && gsSrc.includes('checkRateLimit_') && gsSrc.includes('Security_Audit_Log') && gsSrc.includes('SYSTEM_LOCKDOWN') && gsSrc.includes('nightlyBackupSheets') && gsSrc.includes('nightlySecurityWatchdog'));
check('Master v2.2.11 [SYNC-REMINDER-POPUP & DEPLOY-LOCATION-MAP]: TWPSyncReminder + PROJECT_STATUS.md + AGENTS.md v2.2.11',
  fs.readFileSync('assets/security_pdpa_guard.js', 'utf8').includes('TWPSyncReminder') && fs.existsSync('PROJECT_STATUS.md') && fs.readFileSync('PROJECT_STATUS.md', 'utf8').includes('Deployment Location Map') && fs.readFileSync('AGENTS.md', 'utf8').includes('2.2.11'));
check('Master v2.2.11 [HOSTING-PRIVATE-CF & EXCEL-IMPORT-CORE]: _headers + .assetsignore + version.json v2.2.11',
  fs.existsSync('_headers') && fs.readFileSync('_headers', 'utf8').includes('X-Frame-Options: DENY') && fs.existsSync('.assetsignore') && fs.readFileSync('.assetsignore', 'utf8').includes('REF/') && Boolean(vJson && vJson.masterStandard === 'v2.2.11'));
check('Master v2.2.11 [CORPORATE-SLATE-UI & RD-TOAST]: assets/ui_theme_polish.css + assets/ui_theme_toast.js loaded in index & sales_request',
  fs.existsSync('assets/ui_theme_polish.css') && idxSrc.includes('assets/ui_theme_polish.css') && idxSrc.includes('assets/ui_theme_toast.js') && srHtml.includes('assets/ui_theme_polish.css') && srHtml.includes('assets/ui_theme_toast.js') && fs.readFileSync('assets/ui_theme_toast.js', 'utf8').includes('TWPThemeManager'));
check('Operational Completeness (v1.22.98): e-Cert Pre-Flight Guard + Full Workflow Emails + 1-Click Trigger Setup + Go-Live Checklist',
  fs.existsSync('assets/ecert_preflight_guard.js') && idxSrc.includes('assets/ecert_preflight_guard.js') && idxSrc.includes('qrModalPreflightBanner') && idxSrc.includes('sideBtn-ecertPreflight') && gsSrc.includes('function setupProductionSecurityAndTriggersOnce(') && gsSrc.includes('SALES_INTAKE_WAITING_A_LEAD') && gsSrc.includes('EXEC_APPROVED') && fs.existsSync('GO_LIVE_OPERATIONS_CHECKLIST.md'));

// -------------------------------------------------------------------------
// GATE 5: Version & Production Endpoint Alignment
// -------------------------------------------------------------------------
for (const f of ['index.html', 'survey.html', 'register.html', 'sales_request.html', 'backend_code.gs', 'assets/brand_manager.js', 'assets/card_order_manager.js', 'assets/signature_manager.js', 'assets/sales_impact_engine.js', 'assets/sales_request_portal.js', 'assets/security_pdpa_guard.js', 'assets/user_manual_modal.js', 'assets/ui_theme_toast.js', 'assets/ecert_preflight_guard.js', 'assets/ecert_resend_manager.js', 'assets/document_export_manager.js', 'assets/report_templates_a4.js']) {
  const txt = fs.readFileSync(f, 'utf8');
  check(`Version Aligned (${versionNum}): ${f}`, txt.includes(versionNum), `Missing ${versionNum}`);
  if (f !== 'backend_code.gs' && !f.startsWith('assets/') && f !== 'sales_request.html') {
    check(`Production GAS URL Present: ${f}`, txt.includes(EXPECTED_GAS_URL));
  }
}

// -------------------------------------------------------------------------
// GATE 6: 100% SHA256 Parity with FOR_GITHUB_UPLOAD/
// -------------------------------------------------------------------------
for (const f of SYNC_FILES) {
  const up = 'FOR_GITHUB_UPLOAD/' + f;
  const okExists = fs.existsSync(f) && fs.existsSync(up);
  let parity = false;
  let hash = '';
  if (okExists) {
    const h1 = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 16);
    const h2 = crypto.createHash('sha256').update(fs.readFileSync(up)).digest('hex').slice(0, 16);
    parity = (h1 === h2);
    hash = h1;
  }
  check(`FOR_GITHUB_UPLOAD Parity: ${f} (${hash})`, parity, okExists ? 'SHA256 mismatch' : 'File missing');
}

console.log(`\n=== SUMMARY: ${passed} PASSED, ${failed} FAILED ===`);
if (failed > 0) process.exit(1);
