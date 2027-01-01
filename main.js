const { app, BrowserWindow, shell } = require('electron');

const APP_URL = "https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app";
const CHECK_INTERVAL_MS = 1000;
let activeVersion = null;
let isCheckingVersion = false;

function startBackgroundUpdater(win) {
  const check = async () => {
    if (isCheckingVersion || win.isDestroyed()) return;
    isCheckingVersion = true;
    try {
      const res = await fetch(`${APP_URL}/version.json?t=${Date.now()}`, {
        cache: 'no-store',
      });
      if (!res.ok) return;
      const data = await res.json();
      const serverVersion = typeof data?.version === 'string' ? data.version : '';
      if (!serverVersion) return;

      if (!activeVersion) {
        activeVersion = serverVersion;
        return;
      }

      if (serverVersion !== activeVersion) {
        activeVersion = serverVersion;
        await win.webContents.session.clearCache();
        if (!win.isDestroyed()) {
          win.webContents.reloadIgnoringCache();
        }
      }
    } catch {
      // Ignore temporary offline errors
    } finally {
      isCheckingVersion = false;
    }
  };

  void check();
  const timer = setInterval(() => void check(), CHECK_INTERVAL_MS);
  win.on('closed', () => clearInterval(timer));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 600,
    title: 'Drive Facuedu AYUDA',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Load live HTTPS app so updates deploy automatically without reinstalling
  win.loadURL(APP_URL);
  startBackgroundUpdater(win);

  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url);
      const base = new URL(APP_URL);
      if (target.origin !== base.origin) {
        shell.openExternal(url);
        return { action: 'deny' };
      }
    } catch {
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
