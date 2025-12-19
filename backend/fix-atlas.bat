@echo off
echo 🔧 QuickTopUp Atlas Connection Fix
echo.

echo [1/3] Testing Atlas Connection...
node test-atlas.js

if %ERRORLEVEL% EQU 0 (
    echo.
    echo [2/3] Initializing Database...
    node scripts/resetUsers.js
    
    echo.
    echo [3/3] Starting Server...
    npm start
) else (
    echo.
    echo ❌ Atlas connection failed!
    echo.
    echo 🔧 Manual Fix Required:
    echo 1. Go to MongoDB Atlas Dashboard
    echo 2. Network Access → Add IP → Allow Access from Anywhere (0.0.0.0/0)
    echo 3. Database Access → Verify user 'admin' with password 'admin123'
    echo 4. Wait 2-3 minutes and run this script again
    echo.
    pause
)