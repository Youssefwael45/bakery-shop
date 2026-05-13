@echo off
REM Start Backend and Frontend simultaneously

echo Starting Bakery Shop Backend and Frontend...
echo.

REM Start Backend in a new terminal
echo Starting Backend on port 5000...
start "Backend Server" powershell -NoExit -Command "cd 'd:\Study\Zip project\bakry shop\backend' && npm start"

REM Wait a moment for backend to start
timeout /t 2 /nobreak

REM Start Frontend in a new terminal
echo Starting Frontend on port 3000...
start "Frontend App" powershell -NoExit -Command "cd 'd:\Study\Zip project\bakry shop\frontend' && npm start"

echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
