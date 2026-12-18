const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('node:path');

const APP_URL = 'https://katabycotech.ai.studio/';

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 700,
    show: false,
    autoHideMenuBar: true,
    title: 'KHATA by CoTech',
    backgroundColor: '#f5f7fa',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.once('ready-to-show', () => win.show());
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.loadURL(APP_URL).catch(async () => {
    await dialog.showMessageBox(win, {
      type: 'error',
      title: 'KHATA connection error',
      message: 'KHATA could not be opened.',
      detail: 'Please check your internet connection and try again.'
    });
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
