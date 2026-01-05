import { contextBridge } from 'electron';

// Expose protected methods that allow the renderer process to use
// the API in a secure way
contextBridge.exposeInMainWorld('electronAPI', {
  platform: process.platform,
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  }
});

