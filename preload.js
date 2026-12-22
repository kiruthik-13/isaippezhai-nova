const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('novaDesktop', {
  onOpenFiles: callback => ipcRenderer.on('nova:open-files', (_event, files) => callback(files)),
  openMusicFolder: (known) => ipcRenderer.invoke('nova:music-folder', known || []),
  deleteFile: (filePath) => ipcRenderer.invoke('nova:delete-file', filePath)
});
