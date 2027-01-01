const { app, BrowserWindow, shell } = require('electron');

const APP_URL = 'https://ayudafacuedudrive.ai.studio';
const CHECK_INTERVAL_MS = 1000;
const AUTH_HOSTS = new Set([
  'ayudadrivefacueduloginsetup.firebaseapp.com',
  'accounts.google.com',
  'accounts.youtube.com',
]);

let activeVersion = null;
let isCheckingVersion = false;

function isAllowedPopup(urlStr) {
  try {
    const parsed = new URL(urlStr);
    const base = new URL(APP_URL);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.origin === base.origin) return true;
    if (AUTH_HOSTS.has(parsed.hostname)) return true;
    if (parsed.hostname.endsWith('.googleusercontent.com')) return true;
    return false;
  } catch {
    return false;
  }
}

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
      // Ignorar errores temporales sin conexión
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

  // Quitar la marca "Electron/..." del User-Agent para que Google OAuth funcione sin bloqueo
  const cleanUA = win.webContents
    .getUserAgent()
    .replace(/\sElectron\/[^\s]+/g, '');
  win.webContents.setUserAgent(cleanUA);

  win.loadURL(APP_URL);
  startBackgroundUpdater(win);

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (isAllowedPopup(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520,
          height: 660,
          autoHideMenuBar: true,
          parent: win,
          modal: false,
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true,
          },
        },
      };
    }

    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        shell.openExternal(url);
      }
    } catch {
      // Ignorar URL inválida
    }
    return { action: 'deny' };
  });

  win.webContents.on('did-create-window', (childWin) => {
    childWin.webContents.setUserAgent(cleanUA);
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
