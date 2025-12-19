@echo off
echo Starting QuickTopUp Application...
echo.

echo [1/3] Starting Backend Server...
start "Backend" cmd /k "cd backend && npm run dev"

echo [2/3] Waiting for backend to start...
timeout /t 5 /nobreak > nul

echo [3/3] Starting Frontend Server...
start "Frontend" cmd /k "npm run dev"

echo.
echo ✅ Both servers are starting!
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend: http://localhost:5000
echo 📊 API: http://localhost:5000/api
echo.
echo Press any key to exit...
pause > nul