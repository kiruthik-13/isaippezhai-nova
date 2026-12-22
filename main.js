const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const fs = require('fs');
const path = require('path');

const AUDIO = /\.(mp3|wav|ogg|m4a|flac|aac|opus)$/i;
const TYPES = {
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.m4a': 'audio/mp4', '.flac': 'audio/flac', '.aac': 'audio/aac', '.opus': 'audio/opus'
};

let win = null;
let pending = [];

function collect(argv) {
  const files = argv.slice(app.isPackaged ? 1 : 2).filter(a => AUDIO.test(a) && fs.existsSync(a));
  if (!files.length) return;
  pending = files;
  if (win) sendFiles();
}

function sendFiles() {
  if (!win || !pending.length) return;
  const files = [];
  for (const file of pending) {
    try {
      files.push({
        name: path.basename(file),
        path: file,
        type: TYPES[path.extname(file).toLowerCase()] || 'audio/mpeg',
        buffer: fs.readFileSync(file)
      });
    } catch (error) {
      console.error('Could not open audio file:', file, error);
    }
  }
  pending = [];
  if (files.length) win.webContents.send('nova:open-files', files);
}

function scanRoots() {
  const roots = new Set();
  for (const key of ['music', 'downloads', 'desktop', 'documents', 'videos']) {
    try { roots.add(path.resolve(app.getPath(key))); } catch (error) { console.error('Could not resolve scan root:', key, error); }
  }
  return [...roots];
}

async function readMusicFolder(_event, known = []) {
  const out = [];
  const seen = new Set();
  const skip = new Set(Array.isArray(known) ? known : []);
  const walk = async (dir, depth = 0) => {
    if (depth > 4) return;
    let entries;
    try { entries = await fs.promises.readdir(dir, { withFileTypes: true }); }
    catch (error) { console.error('Could not read folder:', dir, error); return; }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) { await walk(full, depth + 1); continue; }
      if (!AUDIO.test(entry.name)) continue;
      try {
        const st = await fs.promises.stat(full);
        const pathKey = full.toLowerCase();
        if (seen.has(pathKey)) continue;
        seen.add(pathKey);
        const key = pathKey + '|' + st.size;
        if (skip.has(key)) continue;
        out.push({
          name: entry.name,
          path: full,
          type: TYPES[path.extname(entry.name).toLowerCase()] || 'audio/mpeg',
          buffer: await fs.promises.readFile(full)
        });
      } catch (error) { console.error('Could not read audio file:', full, error); }
    }
  };
  for (const root of scanRoots()) await walk(root);
  return out;
}

ipcMain.handle('nova:music-folder', readMusicFolder);
ipcMain.handle('nova:delete-file', async (_event, filePath) => {
  if (typeof filePath !== 'string' || !filePath) return { ok: false, error: 'bad-path' };
  const full = path.resolve(filePath);
  const lower = full.toLowerCase();
  const inside = scanRoots().some(root => {
    const r = root.toLowerCase();
    return lower === r || lower.startsWith(r + path.sep);
  });
  if (!inside) return { ok: false, error: 'outside-music' };
  if (!AUDIO.test(full)) return { ok: false, error: 'not-audio' };
  try { await fs.promises.unlink(full); return { ok: true }; }
  catch (error) { console.error('Could not delete audio file:', full, error); return { ok: false, error: error.code || 'delete-failed' }; }
});

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 360,
    minHeight: 200,
    backgroundColor: '#0b0d12',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      autoplayPolicy: 'no-user-gesture-required'
    }
  });
  Menu.setApplicationMenu(null);
  win.loadFile('desktop.html');
  win.webContents.once('did-finish-load', () => setTimeout(sendFiles, 150));
  win.on('closed', () => { win = null; });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  collect(process.argv);
  app.on('second-instance', (_event, argv) => {
    collect(argv);
    if (win) win.focus();
    else createWindow();
  });
  app.whenReady().then(createWindow);
}

app.on('window-all-closed', () => app.quit());
