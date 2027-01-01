Drive Facuedu AYUDA - Kit de empaquetado (Windows .exe, macOS .dmg/.pkg, Linux .deb/.AppImage)
Versión del build: 1.0.20270101-000739
URL configurada: https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app

ACTUALIZACIÓN AUTOMÁTICA EN SEGUNDO PLANO:
- La app instalada consulta el servidor (version.json) cada 1 segundo mientras hay conexión.
- Si detecta una nueva versión, descarga y aplica la actualización automáticamente en segundo plano.
- Además, el workflow de GitHub Actions se ejecuta en cada push a "main" y manualmente.

COMANDOS LOCALES (Node.js 20+):
  npm install
  npm run build:win     # Genera .exe (NSIS)
  npm run build:mac     # Genera .dmg y .pkg
  npm run build:linux   # Genera .deb y .AppImage
