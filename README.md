# Isaippezhai Nova

Tamil music player built as a standalone HTML app, with an Electron desktop app and an installable web app (PWA).

## Use as an app

Install guide PDF: [IsaippezhaiNova-Install-Guide.pdf](./IsaippezhaiNova-Install-Guide.pdf)

### Windows desktop app

The NSIS installer registers the app as the default for `.mp3`, `.wav`, `.ogg`, `.m4a`, `.flac`, `.aac` and `.opus` files for the current user. Double-click an audio file to open it in Isaippezhai Nova.

Download the installer from the GitHub Releases page, or build it locally:

```powershell
npm install
npm run dist
```

The installer is written to `dist/IsaippezhaiNova-Setup-<version>.exe`.

### Web / PWA

Open the live site on your phone and choose **Install app** / **Add to Home screen**:

https://kiruthik-13.github.io/isaippezhai-nova/

Phones automatically open the dedicated mobile player (`mobile.html`) with four tabs: **இசை / வரிசை / ஒலி / கருவிகள்**. Desktop browsers and the Windows app use the desktop player (`desktop.html`).

## Load music

- **Add Music**: pick one or more audio files and add them to the playlist.
- **Load Folder**: click **Load Folder** and choose a folder. Nova scans that folder and its subfolders and adds supported audio files (`.mp3`, `.wav`, `.ogg`, `.m4a`). Other files are ignored.
- Loaded tracks are sorted by filename, duplicates are skipped (same file name and size), and the track title is the filename without extension.
- After loading, Nova shows a message like `Added 24 songs` (or `No supported music found in this folder`).
- Drag and drop audio files/folders onto the player also works.
- **Private Scan** (`🔒`) scans only on your device—nothing is uploaded. On Windows it automatically checks your Music, Downloads, Desktop, Documents and Videos folders on launch and when you press `♫` or `🔒 Private Scan`. On desktop Chrome/Edge, press `🔒 Private Scan` once and choose a folder; Nova remembers that folder reference (not your audio files) and rescans it on later visits. On Android Chrome, `🔒 Private Scan` opens the folder picker; on iPhone/iPad (Safari) it opens **Add Music** because folder picking isn't supported. Songs stay local in every case.

**Privacy:** Scanning and playback happen locally. Nova stores settings in localStorage and, for web Private Scan, only a folder reference in IndexedDB; it never saves audio files in localStorage/IndexedDB or uploads them. The playlist lasts for the current session. Browser folder access always needs your one-time permission and is not available on every device/browser.

## Auto save

The player saves settings automatically in your browser (EQ, bass, clarity, reverb, level, playback speed, visuals, size, volume, shuffle/repeat). Playlist audio files are not stored in localStorage/IndexedDB.

## Mobile sizing

The web/PWA version adapts to CSS viewport widths from 320 px (compact phones) through 450 px (large phones), and uses a two-column layout on unfolded foldables and small tablets (626–884 px). It uses `dvh` viewport units and `env(safe-area-inset-*)` padding for notches and home indicators, with at least 44–48 px touch targets. Icons are supplied as SVG plus 180/192/384/512 px PNGs for high-density screens. These mobile-only rules are scoped to the web app; the Windows desktop app keeps its original layout.
