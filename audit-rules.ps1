<#
.SYNOPSIS
    Automated Rule Compliance Auditor for .cursorrules (HTML5/Vanilla JS + GAS Starter Kit).
.DESCRIPTION
    Scans project files (.html, .js, .css, .gs) against core guardrails:
      1. Starter Kit files (.cursorrules, PROJECT_STATUS.md)
      2. External CDN Whitelist enforcement
      3. Empty catch blocks (No Symptom Masking)
      4. Lazy placeholder / truncation comments
      5. File line-count budget (<= 500 WARN, > 900 FAIL)
      6. UI/Print standards (Sarabun font & @media print)
      7. Zero-Destruction guard for GAS (.gs files)
.EXAMPLE
    .\audit-rules.ps1
    .\audit-rules.ps1 -Path "C:\path\to\project"
#>
param(
    [string]$Path = "."
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

$rootPath = (Resolve-Path -Path $Path).Path
$passCount = 0
$warnCount = 0
$failCount = 0

function Write-Result {
    param(
        [ValidateSet("PASS", "WARN", "FAIL")]
        [string]$Level,
        [string]$Rule,
        [string]$Message
    )
    switch ($Level) {
        "PASS" { $script:passCount++; $color = "Green" }
        "WARN" { $script:warnCount++; $color = "Yellow" }
        "FAIL" { $script:failCount++; $color = "Red" }
    }
    Write-Host ("[{0}] ({1}) {2}" -f $Level, $Rule, $Message) -ForegroundColor $color
}

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host "  RULES COMPLIANCE AUDIT :: $rootPath" -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

# --- 1. Check Required Governance Files ---
foreach ($reqFile in @("AGENTS.md", ".cursorrules", "PROJECT_STATUS.md")) {
    $full = Join-Path $rootPath $reqFile
    if (Test-Path -Path $full) {
        Write-Result -Level "PASS" -Rule "STARTER-KIT" -Message "Found $reqFile"
    } else {
        Write-Result -Level "FAIL" -Rule "STARTER-KIT" -Message "Missing required file: $reqFile"
    }
}

# --- 1b. Verify AGENTS.md & .cursorrules Rules Body Stay In Sync ---
$agentsPath = Join-Path $rootPath "AGENTS.md"
$cursorPath = Join-Path $rootPath ".cursorrules"
if ((Test-Path -Path $agentsPath) -and (Test-Path -Path $cursorPath)) {
    $agentsBody = ((Get-Content -Path $agentsPath -Raw) -replace '^[\s\S]*?(?=## 1\.)', '').Trim()
    $cursorBody = ((Get-Content -Path $cursorPath -Raw) -replace '^[\s\S]*?(?=## 1\.)', '').Trim()
    if ($agentsBody -eq $cursorBody) {
        Write-Result -Level "PASS" -Rule "RULES-SYNC" -Message "AGENTS.md and .cursorrules are 100% in sync."
    } else {
        Write-Result -Level "WARN" -Rule "RULES-SYNC" -Message "AGENTS.md and .cursorrules differ - sync them to preserve SSOT."
    }
}

# --- Collect Source Files (excluding .git, node_modules, dist, build) ---
$extensions = @(".html", ".htm", ".js", ".css", ".gs")
$sourceFiles = @(Get-ChildItem -Path $rootPath -Recurse -File -ErrorAction SilentlyContinue | Where-Object {
    $rel = $_.FullName.Substring($rootPath.Length)
    ($extensions -contains $_.Extension.ToLowerInvariant()) -and
    ($rel -notmatch '[\\/](\.git|node_modules|dist|build)[\\/]')
})

if ($sourceFiles.Count -eq 0) {
    Write-Result -Level "WARN" -Rule "FILES" -Message "No source files (.html/.js/.css/.gs) found yet - starter kit ready."
} else {
    Write-Host ("Scanning {0} source file(s)..." -f $sourceFiles.Count) -ForegroundColor Gray
}

# --- Allowed CDN Patterns (Match .cursorrules Section 2 Whitelist) ---
$allowedCdnPatterns = @(
    'fonts\.googleapis\.com',
    'fonts\.gstatic\.com',
    'cdn\.tailwindcss\.com',
    'chart\.js',
    'chart\.umd',
    'xlsx',
    'sheetjs',
    'pdf\.min\.js',
    'pdf\.js',
    'pdfjs',
    'html2pdf',
    'font-awesome',
    'fontawesome',
    'lucide'
)

# --- Forbidden Lazy Placeholder Patterns ---
$placeholderPatterns = @(
    '//\s*\.\.\.\s*rest\b',
    '//\s*\.\.\.\s*existing\b',
    '/\*\s*\.\.\.\s*existing\b',
    '/\*\s*existing\s+(styles|code)\s*\*/',
    '<!--\s*\.\.\.\s*(rest|existing)'
)

$allCssText = ""
foreach ($f in ($sourceFiles | Where-Object { $_.Extension.ToLowerInvariant() -eq ".css" })) {
    $allCssText += (Get-Content -Path $f.FullName -Raw -ErrorAction SilentlyContinue) + "`n"
}

foreach ($file in $sourceFiles) {
    $relPath = $file.FullName.Substring($rootPath.Length).TrimStart('\', '/')
    $ext = $file.Extension.ToLowerInvariant()
    $raw = Get-Content -Path $file.FullName -Raw -ErrorAction SilentlyContinue
    if ($null -eq $raw) { $raw = "" }
    $lines = @($raw -split "`r?`n")
    $lineCount = $lines.Count

    # --- 2. File Size Budget Check ---
    if ($lineCount -gt 900) {
        Write-Result -Level "FAIL" -Rule "SIZE-BUDGET" -Message "$relPath has $lineCount lines (> 900 hard ceiling; split into modules)."
    } elseif ($lineCount -gt 500) {
        Write-Result -Level "WARN" -Rule "SIZE-BUDGET" -Message "$relPath has $lineCount lines (> 500 soft budget; consider splitting)."
    } else {
        Write-Result -Level "PASS" -Rule "SIZE-BUDGET" -Message "$relPath ($lineCount lines <= 500)"
    }

    # --- 3. Lazy Placeholder Detection ---
    $foundPlaceholder = $false
    foreach ($pat in $placeholderPatterns) {
        if ($raw -match "(?i)$pat") {
            Write-Result -Level "FAIL" -Rule "NO-PLACEHOLDER" -Message "$relPath contains lazy truncation comment matching '$pat'"
            $foundPlaceholder = $true
        }
    }
    if (-not $foundPlaceholder) {
        Write-Result -Level "PASS" -Rule "NO-PLACEHOLDER" -Message "$relPath has no lazy truncation comments."
    }

    # --- 4. Empty Catch Detection (JS / GS / HTML) ---
    if ($ext -in @(".js", ".gs", ".html", ".htm")) {
        $emptyCatchRegex = 'catch\s*(\([^)]*\))?\s*\{\s*(//[^\r\n]*\s*|/\*[\s\S]*?\*/\s*)*\}'
        if ($raw -match $emptyCatchRegex) {
            Write-Result -Level "FAIL" -Rule "NO-EMPTY-CATCH" -Message "$relPath contains an empty catch block (symptom masking)."
        } else {
            Write-Result -Level "PASS" -Rule "NO-EMPTY-CATCH" -Message "$relPath has no empty catch blocks."
        }
    }

    # --- 5. HTML-Specific Checks: CDN Whitelist, Sarabun Font, @media print ---
    if ($ext -in @(".html", ".htm")) {
        $tagMatches = [regex]::Matches($raw, '(?is)<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["''](https?://[^"'']+)["'']')
        $badUrls = @()
        foreach ($m in $tagMatches) {
            $url = $m.Groups[1].Value
            $isAllowed = $false
            foreach ($allowPat in $allowedCdnPatterns) {
                if ($url -match "(?i)$allowPat") {
                    $isAllowed = $true
                    break
                }
            }
            if (-not $isAllowed) {
                $badUrls += $url
            }
        }
        if ($badUrls.Count -gt 0) {
            foreach ($u in ($badUrls | Select-Object -Unique)) {
                Write-Result -Level "FAIL" -Rule "CDN-WHITELIST" -Message "$relPath loads non-whitelisted URL: $u"
            }
        } else {
            Write-Result -Level "PASS" -Rule "CDN-WHITELIST" -Message "$relPath external scripts/links comply with whitelist."
        }

        if ($raw -match '(?i)Sarabun') {
            Write-Result -Level "PASS" -Rule "TYPOGRAPHY" -Message "$relPath references Sarabun font."
        } else {
            Write-Result -Level "WARN" -Rule "TYPOGRAPHY" -Message "$relPath does not reference Sarabun font."
        }

        if (($raw -match '(?i)@media\s+print') -or ($allCssText -match '(?i)@media\s+print')) {
            Write-Result -Level "PASS" -Rule "A4-PRINT" -Message "$relPath (or linked CSS) includes @media print rules."
        } else {
            Write-Result -Level "WARN" -Rule "A4-PRINT" -Message "$relPath has no @media print rule detected."
        }
    }

    # --- 6. GAS-Specific Check: Zero-Destruction Lock ---
    if ($ext -eq ".gs") {
        $destructMatches = [regex]::Matches($raw, '\.(clear|clearContent|clearContents|deleteRow|deleteRows|deleteSheet|setTrashed)\s*\(')
        if ($destructMatches.Count -eq 0) {
            Write-Result -Level "PASS" -Rule "GAS-ZERO-DESTRUCT" -Message "$relPath has no destructive sheet/drive calls."
        } else {
            $methods = ($destructMatches | ForEach-Object { $_.Groups[1].Value } | Select-Object -Unique) -join ", "
            $hasConfirmGuard = ($raw -match '(?i)(confirm|confirmCode|confirmToken|CONFIRM_)')
            $hasBackupGuard = ($raw -match '(?i)(backup|copyTo|makeCopy)')
            if ($hasConfirmGuard -and $hasBackupGuard) {
                Write-Result -Level "WARN" -Rule "GAS-ZERO-DESTRUCT" -Message "$relPath uses [$methods] (confirm + backup keywords found; manually verify not directly runnable at top-level)."
            } else {
                Write-Result -Level "FAIL" -Rule "GAS-ZERO-DESTRUCT" -Message "$relPath uses destructive call(s) [$methods] without explicit confirmation + auto-backup guard."
            }
        }
    }
}

Write-Host "============================================================" -ForegroundColor Cyan
Write-Host ("  SUMMARY :: PASS: {0} | WARN: {1} | FAIL: {2}" -f $passCount, $warnCount, $failCount) -ForegroundColor Cyan
Write-Host "============================================================" -ForegroundColor Cyan

if ($failCount -gt 0) {
    exit 1
}
exit 0
