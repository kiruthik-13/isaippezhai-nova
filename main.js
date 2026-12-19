const { app, BrowserWindow, Menu } = require('electron');
function createWindow() {
  const w = new BrowserWindow({
    width: 1280, height: 800, minWidth: 360, minHeight: 200,
    backgroundColor: '#0b0d12', autoHideMenuBar: true,
    webPreferences: { autoplayPolicy: 'no-user-gesture-required' }
  });
  Menu.setApplicationMenu(null);
  w.loadFile('index.html');
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
