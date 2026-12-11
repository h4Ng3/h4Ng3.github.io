# deploy.ps1 : clean -> build -> push to gh-pages
$ErrorActionPreference = "Stop"
Push-Location $PSScriptRoot

Write-Host "== clean =="
npm run clean

Write-Host "== build =="
npm run build

Write-Host "== deploy =="
npx hexo deploy

Pop-Location
