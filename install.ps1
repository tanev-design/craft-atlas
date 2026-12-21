$ErrorActionPreference = "Stop"
$src = Join-Path $PSScriptRoot "skills\plinta"
$targets = @(
  "$HOME\.gemini\config\skills\plinta",
  "$HOME\.claude\skills\plinta",
  "$HOME\.cursor\skills\plinta",
  "$HOME\.codex\skills\plinta",
  "$HOME\.agents\skills\plinta"
)
Write-Host "Installing Plinta skill from $src ..." -ForegroundColor Cyan
foreach ($dir in $targets) {
  $parent = Split-Path -Parent $dir
  if (-not (Test-Path $parent)) { New-Item -ItemType Directory -Path $parent -Force | Out-Null }
  Copy-Item -Path $src -Destination $dir -Recurse -Force
  Write-Host "  -> Installed: $dir" -ForegroundColor Green
}
Write-Host "Done! Plinta is active across Antigravity, Claude Code, Cursor, Codex, and Agent Skills." -ForegroundColor Cyan
