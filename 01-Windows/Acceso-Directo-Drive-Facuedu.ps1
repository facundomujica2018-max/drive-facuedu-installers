# Drive Facuedu AYUDA - Script seguro de acceso directo (PowerShell)
$url = "https://ais-dev-vqeb3pwdhhpxau62cmjkd3-734303419156.us-west2.run.app"
$desktop = [System.Environment]::GetFolderPath('Desktop')
$shortcutPath = Join-Path $desktop "Drive Facuedu AYUDA.url"

"[InternetShortcut]" | Out-File -FilePath $shortcutPath -Encoding utf8
"URL=$url" | Out-File -FilePath $shortcutPath -Append -Encoding utf8
"IconIndex=0" | Out-File -FilePath $shortcutPath -Append -Encoding utf8

Write-Host "Acceso directo de Drive Facuedu AYUDA creado en tu Escritorio." -ForegroundColor Green
Start-Sleep -Seconds 2
