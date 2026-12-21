$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$python = 'C:\Program Files\Python312\python.exe'
if (-not (Test-Path $python)) {
  $cmd = Get-Command python -ErrorAction SilentlyContinue
  if ($cmd) { $python = $cmd.Source }
}
$dist = Join-Path $root 'dist-exe'
$build = Join-Path $root 'build-exe'
$exe = Join-Path $dist 'Forge.exe'

Get-CimInstance Win32_Process -Filter "Name='Forge.exe'" |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
Start-Sleep -Seconds 2

Remove-Item -LiteralPath $exe -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Path $dist -Force | Out-Null

$ffmpeg = & $python -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())"
if ($LASTEXITCODE -ne 0 -or -not (Test-Path $ffmpeg)) { throw 'imageio-ffmpeg binary missing' }

& $python -m PyInstaller @(
  '--noconfirm', '--clean', '--windowed', '--onefile',
  '--name', 'Forge',
  '--icon', (Join-Path $root 'assets\Forge.ico'),
  '--distpath', $dist,
  '--workpath', $build,
  '--specpath', $root,
  '--add-data', "$root\web;web",
  '--add-binary', "$ffmpeg;.",
  '--collect-all', 'imageio_ffmpeg',
  '--collect-all', 'webview',
  '--hidden-import', 'webview.platforms.winforms',
  '--hidden-import', 'webview.platforms.edgechromium',
  '--hidden-import', 'server',
  "$root\desktop.py"
)

if ($LASTEXITCODE -ne 0) { throw "PyInstaller failed with code $LASTEXITCODE" }
Write-Host "Single-file EXE ready: $exe"
