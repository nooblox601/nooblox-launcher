const { app, BrowserWindow } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

let mainWindow;
let robloxProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800
  });

  mainWindow.loadURL("https://www.roblox.com");
}

function startRoblox() {
  const exePath = "C:\\CAMINHO\\PARA\\emulation\\RobloxPlayerBeta.exe";

  robloxProcess = spawn(exePath, [], {
    detached: false
  });

  robloxProcess.on("spawn", () => {
    console.log("Roblox iniciado");
  });

  robloxProcess.on("exit", (code) => {
    console.log("Roblox fechou. Código:", code);
    // aqui você decide o que fazer
  });

  robloxProcess.on("error", (err) => {
    console.log("Erro ao abrir:", err);
  });
}

app.whenReady().then(() => {
  createWindow();
  startRoblox(); // chama quando quiser
});
