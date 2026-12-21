$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$version = 'v9.2'
$dist = Join-Path $root 'dist'
$stage = Join-Path $dist "Forge-$version"
$zip = Join-Path $dist "Forge-$version.zip"

Remove-Item -LiteralPath $stage -Recurse -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $stage -Force | Out-Null
New-Item -ItemType Directory -Path $dist -Force | Out-Null

$exe = Join-Path $root 'dist-exe\Forge.exe'
if (-not (Test-Path -LiteralPath $exe)) {
  throw "Build the EXE first: powershell -NoProfile -ExecutionPolicy Bypass -File .\build-exe.ps1"
}
Copy-Item -LiteralPath $exe -Destination $stage -Force
Copy-Item -LiteralPath (Join-Path $root 'START.txt') -Destination $stage -Force
Copy-Item -LiteralPath (Join-Path $root 'README.md') -Destination $stage -Force
$branding = Join-Path $stage 'Branding'
New-Item -ItemType Directory -Path $branding -Force | Out-Null
foreach ($asset in @('Forge-Icon.png', 'Forge-Banner.png', 'Forge-Screenshot.png', 'Forge-Logo.png', 'Forge-Logo-Mark.png')) {
  Copy-Item -LiteralPath (Join-Path $root "assets\$asset") -Destination $branding -Force
}

$items = Get-ChildItem -LiteralPath $stage -Force
Compress-Archive -Path $items.FullName -DestinationPath $zip -Force
Write-Host "Release ready: $zip"
