# Start Backend and Frontend simultaneously
Write-Host "Starting Bakery Shop Backend and Frontend..." -ForegroundColor Green

# Start Backend in a new terminal
Write-Host "Starting Backend on port 5000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"d:\Study\Zip project\bakry shop\backend`"; npm start"

# Wait a moment for backend to start
Start-Sleep -Seconds 2

# Start Frontend in a new terminal
Write-Host "Starting Frontend on port 3000..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"d:\Study\Zip project\bakry shop\frontend`"; npm start"

Write-Host "`n✅ Both servers are starting!" -ForegroundColor Green
Write-Host "Backend: http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Yellow
