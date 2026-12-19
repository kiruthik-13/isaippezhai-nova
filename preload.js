const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('novaDesktop', {
  onOpenFiles: callback => ipcRenderer.on('nova:open-files', (_event, files) => callback(files))
});
