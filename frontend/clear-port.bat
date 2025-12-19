@echo off
echo Clearing port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a 2>nul
)
echo Port 5000 cleared!
timeout /t 2 >nul
cd backend
echo Starting server...
npm start