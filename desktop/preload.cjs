'use strict';
/** What the game may ask of the window. */
const { contextBridge, ipcRenderer } = require('electron');
const { version, full } = ipcRenderer.sendSync('state');
contextBridge.exposeInMainWorld('desktop', {
  version, full,
  turn: (on) => ipcRenderer.invoke('full', on),
  onFull: (tell) => void ipcRenderer.on('full', (_, on) => tell(on)),
  quit: () => ipcRenderer.send('quit'),
});
