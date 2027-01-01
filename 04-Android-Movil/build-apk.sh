#!/usr/bin/env bash
set -euo pipefail

# Compila un APK Android real y firmado usando Bubblewrap (TWA).
# Build: 1.0.20270101-000739
npm install -g @bubblewrap/cli
bubblewrap init --manifest="https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app/manifest.webmanifest"
bubblewrap build
echo "APK firmado generado en app-release-signed.apk"
