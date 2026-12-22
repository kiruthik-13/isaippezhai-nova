# Isaippezhai Nova (இசைப்பேழை நோவா)

Tamil music player built as a standalone HTML app, with a Windows Electron desktop app and an installable web app (PWA).

**Latest version: 1.4.0** — [Download Windows installer](https://github.com/kiruthik-13/isaippezhai-nova/releases/download/v1.4.0/IsaippezhaiNova-Setup-1.4.0.exe) · [All releases](https://github.com/kiruthik-13/isaippezhai-nova/releases)

## Use as an app

Install guide PDF: [IsaippezhaiNova-Install-Guide.pdf](./IsaippezhaiNova-Install-Guide.pdf)

### Windows desktop app

The NSIS installer registers the app as the default for `.mp3`, `.wav`, `.ogg`, `.m4a`, `.flac`, `.aac` and `.opus` files for the current user. Double-click an audio file to open it in Isaippezhai Nova.

Download `IsaippezhaiNova-Setup-1.4.0.exe` from the [v1.4.0 release](https://github.com/kiruthik-13/isaippezhai-nova/releases/tag/v1.4.0), or build it locally:

```powershell
npm install
npm run dist
```

The installer is written to `dist/IsaippezhaiNova-Setup-<version>.exe`. The installer is unsigned, so Windows SmartScreen may show a warning; choose **More info → Run anyway**.

### Web / PWA

Open the live site on your device and choose **Install app** / **Add to Home screen**:

https://kiruthik-13.github.io/isaippezhai-nova/

Phones automatically open the dedicated mobile player (`mobile.html`) with four tabs: **இசை / வரிசை / ஒலி / கருவிகள்**. Desktop browsers and the Windows app use the two-column desktop player (`desktop.html`).

## Load music

- **Add Music**: pick one or more audio files and add them to the playlist.
- **Load Folder / Folder**: choose a folder; supported audio files (`.mp3`, `.wav`, `.ogg`, `.m4a`) in it and its subfolders are added, sorted by filename. Other files are ignored and duplicates (same name and size) are skipped. The track title is the filename without extension.
- After loading, Nova shows a message like `Added 24 songs` (or `No supported music found in this folder`).
- Drag and drop audio files/folders onto the player also works.
- **Private Scan** (`🔒`) scans only on your device—nothing is uploaded. On Windows it automatically scans your Music, Downloads, Desktop, Documents and Videos folders on launch and when you press `🔒`. On the web, it opens the device's folder picker; on iPhone/iPad (Safari), where folder picking isn't supported, use **Add Music**. Songs stay local in every case.

**Privacy:** Scanning and playback happen locally. Nova stores settings in localStorage; it never saves audio files in localStorage/IndexedDB or uploads them. The playlist lasts for the current session. Browser folder access requires your permission and is not available on every device/browser.

## Auto save

The player saves settings automatically in localStorage (volume, shuffle/repeat, EQ bass/mid/treble, 3D surround, visualizer mode, sleep timer, sort order and desktop size). Playlist audio files are not stored in localStorage/IndexedDB.

## Mobile sizing

The web/PWA version uses dedicated mobile and desktop layouts with `dvh` viewport units and `env(safe-area-inset-*)` padding for notches and home indicators, with at least 44–48 px touch targets. Icons are supplied as SVG plus 180/192/384/512 px PNGs for high-density screens. The Windows desktop app uses `desktop.html` with its full two-column layout.
