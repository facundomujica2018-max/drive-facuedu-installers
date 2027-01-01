@echo off
chcp 65001 >nul
title Drive Facuedu AYUDA - Acceso Directo Seguro
echo ====================================================================
echo   Drive Facuedu AYUDA - Acceso directo para Windows (Auto-actualizable)
echo ====================================================================
echo.

set "URL=https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app"
set "SHORTCUT=%USERPROFILE%\Desktop\Drive Facuedu AYUDA.url"

echo [InternetShortcut] > "%SHORTCUT%"
echo URL=%URL% >> "%SHORTCUT%"
echo IconIndex=0 >> "%SHORTCUT%"
echo IconFile=%SystemRoot%\system32\shell32.dll >> "%SHORTCUT%"

echo [OK] Acceso directo creado en tu Escritorio.
echo Cada vez que se actualiza la app, se abre automaticamente la ultima version.
pause
