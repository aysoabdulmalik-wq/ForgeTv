# Forge for iOS

Native SwiftUI client for Xtream providers, built to produce an **unsigned IPA** without a Mac.

## What it does
- Xtream login (server URL + username + password, password kept in Keychain).
- Live channels, series (with seasons/episodes) and movies, with search.
- Native Apple player (AVPlayer): HLS live, PiP, AirPlay and subtitles.
- External player hand-off (Infuse / VLC via URL schemes) and share sheet.
- Dark, RTL-friendly UI.

## Requirements
- iOS 16 or newer.
- No Mac needed to build: GitHub Actions runs the macOS build.

## Build the IPA (GitHub Actions)
The workflow lives at `.github/workflows/ios-ipa.yml` in the repository root.
1. Push the repository to GitHub.
2. Actions → **iOS IPA** → Run workflow (or push to `main`).
3. Download the `Forge-unsigned-ipa` artifact.

Publishing a GitHub **Release** attaches `Forge-unsigned.ipa` to it automatically.

## Install on iPhone (personal use)
The IPA is unsigned; sign it yourself:
1. Download `Forge-unsigned.ipa` to a Windows PC with iTunes installed.
2. Sign and install with **Sideloadly** or **AltStore** using your Apple ID (free account works, certificate lasts 7 days and must be renewed).
3. On iOS versions supported by **TrollStore** or with **ESign**, you can sign directly on the device instead.

## Local build (on a Mac)
```bash
brew install xcodegen
cd ios
xcodegen generate
open Forge.xcodeproj
```

## Layout
- `project.yml` – XcodeGen project definition.
- `Forge/` – Swift sources and assets.
- `.github/workflows/ios-ipa.yml` – CI that builds the unsigned IPA.
