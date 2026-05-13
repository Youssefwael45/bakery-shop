# Start backend and frontend in separate PowerShell windows.
Write-Host "Starting Bakery Shop backend and frontend..." -ForegroundColor Green

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $projectRoot "backend"
$frontendPath = Join-Path $projectRoot "frontend"

Write-Host "Starting backend on port 5000..." -ForegroundColor Cyan
Start-Process powershell -WindowStyle Normal -ArgumentList "-NoExit", "-Command", "cd `"$backendPath`"; npm start"

Start-Sleep -Seconds 2

Write-Host "Starting frontend on port 3000..." -ForegroundColor Cyan
Start-Process powershell -WindowStyle Normal -ArgumentList "-NoExit", "-Command", "cd `"$frontendPath`"; npm start"

Write-Host "`nBoth servers are starting." -ForegroundColor Green
Write-Host "Backend: http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
