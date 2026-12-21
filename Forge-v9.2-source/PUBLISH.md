# Publish to GitHub

## v9.2 Release
1. On GitHub go to **Releases → Create a new release**.
2. Tag: `v9.2`, title: `Forge v9.2 — single-file`.
3. Attach **only** the portable ZIP:
   `Forge\dist\Forge-v9.2.zip`
4. Description:

```text
Forge v9.2 — portable Windows desktop app for Xtream playlists.

1. Download Forge-v9.2.zip and extract it.
2. Double-click Forge.exe. It is one file: no installer, no admin rights, no added folder.
3. On first launch enter your own Xtream URL, username and password.

Built-in player only (MKV/AVI are remuxed locally by an embedded ffmpeg). No VLC, no Kodi.
Requires Microsoft Edge WebView2 Runtime (preinstalled on most Windows 10/11).
Credentials and runtime data stay under %APPDATA%\Forge and are never bundled.
Old NovaTV accounts are migrated automatically from %APPDATA%\NovaTV.
```

5. Publish. Share `https://github.com/aysoabdulmalik-wq/NovaTV/releases/latest` (the repository name may stay NovaTV; the app is Forge).

## Source repository
The clean source tree is `Forge-github`. It excludes runtime data, credentials, downloads, cache, and build outputs. `.gitignore` excludes `dist/`, `dist-exe/`, `build-exe/`, `data/`, and credentials.

## Rebuilding after source changes
```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-exe.ps1
powershell -NoProfile -ExecutionPolicy Bypass -File .\build-release.ps1
```
The first command rebuilds `dist-exe\Forge.exe`; the second wraps it into `dist\Forge-v9.2.zip`.

## Security notes
- Never commit `data/`, `config.json`, `progress.json`, `downloads.json`, cache, HLS segments, or screenshots containing a real account.
- Unsigned EXEs may trigger SmartScreen. Explain exactly what the app does; do not ask users to disable antivirus.
- A code-signing certificate would reduce warnings but is not required for the portable app.
