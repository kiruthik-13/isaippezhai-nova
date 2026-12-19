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

Open the live site in Chrome or Edge and choose **Install app** / **Add to Home screen**:

https://kiruthik-13.github.io/isaippezhai-nova/

## Auto save

The player saves automatically in your browser:

- Settings: EQ, bass, clarity, reverb, level, playback speed, visuals, size, volume, shuffle/repeat.
- Library: added audio files are stored in IndexedDB, so they return after a reload.
- Favorites, sort order, last selected track and playback position are restored.

Data stays in the browser/device where it was added. Clearing site data removes the saved library and settings.
