@echo off
echo ========================================
echo QuickTopUp - Clean Start
echo ========================================
echo.

echo 🔍 Checking for existing processes on port 5000...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :5000 ^| findstr LISTENING') do (
    echo 🚫 Killing process %%a on port 5000...
    taskkill /F /PID %%a >nul 2>&1
)

echo ✅ Port 5000 cleared!
echo.

echo 🧪 Testing Atlas connection...
cd backend
node test-atlas.js

echo.
echo 🚀 Starting fresh backend server...
npm run dev