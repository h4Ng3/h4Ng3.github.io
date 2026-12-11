# start-preview.ps1 : 启动本地预览并打开浏览器
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 4000

$listener = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $listener) {
    Start-Process powershell -ArgumentList @(
        "-NoExit",
        "-Command",
        "Set-Location '$root'; npm run server"
    )
    Start-Sleep -Seconds 4
}

Start-Process "http://localhost:$port/"
