const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  openGame: () => ipcRenderer.send("open-game")
});
