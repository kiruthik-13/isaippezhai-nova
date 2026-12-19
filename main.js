const { app, BrowserWindow, Menu } = require('electron');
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
  win.loadFile('index.html');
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
