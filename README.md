# Isaippezhai Nova

Tamil music player built as a standalone HTML app, with an Electron wrapper.

## Auto save

The player saves automatically in your browser:

- Settings: EQ, bass, clarity, reverb, level, playback speed, visuals, size, volume, shuffle/repeat.
- Library: added audio files are stored in IndexedDB, so they return after a reload.
- Favorites, sort order, last selected track and playback position are restored.

Data stays in the browser/device where it was added. Clearing site data removes the saved library and settings.

## Run locally

Open `index.html` in a browser, or:

```powershell
npm install
npm start
```

Live demo: https://kiruthik-13.github.io/isaippezhai-nova/
