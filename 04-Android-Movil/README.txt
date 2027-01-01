Drive Facuedu AYUDA - Kit real para Android APK (Trusted Web Activity / Bubblewrap)
Versión del build: 1.0.20270101-000739
URL configurada: https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app

Al usar Trusted Web Activity (TWA), todos los cambios de la app se actualizan
automáticamente en el teléfono sin tener que reinstalar el APK.

PASOS PARA COMPILAR UN APK REAL FIRMADO:
1. Instala Node.js 20+ y ejecuta:
   npm install -g @bubblewrap/cli
2. Inicializa el proyecto:
   bubblewrap init --manifest="https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app/manifest.webmanifest"
3. Compila y firma el APK:
   bubblewrap build
4. Instala "app-release-signed.apk" en tu Android.
