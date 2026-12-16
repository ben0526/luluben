# Local config only. No Git staging, remote write, or external requests.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
Push-Location -LiteralPath $root
try {
    $rel = 'v2/local-preview/contact.json'
    $tracked = git ls-files -- $rel
    if ($LASTEXITCODE -ne 0 -or $tracked) { throw 'STOP: config is tracked or Git check failed.' }
    git check-ignore -q -- $rel
    if ($LASTEXITCODE -ne 0) { throw 'STOP: local config is not ignored. Install v2/.gitignore first.' }
    $path = Join-Path $root $rel
    if (Test-Path -LiteralPath $path) { throw 'STOP: config already exists. Edit it manually if needed.' }
    $value = (Read-Host 'Paste PRIVATE Contact Web App /dev URL (not Admin URL)').Trim()
    if ($value -cnotmatch '^https://script\.google\.com/macros/s/[A-Za-z0-9_-]+/dev$') { throw 'STOP: expected a Google Apps Script /dev URL.' }
    $dir = Split-Path -Parent $path
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    $json = @{testUrl=$value} | ConvertTo-Json -Compress
    [System.IO.File]::WriteAllText($path, $json, (New-Object System.Text.UTF8Encoding($false)))
    Write-Host 'CONTACT_PREVIEW_READY | local config is ignored by Git'
} finally { Pop-Location }
