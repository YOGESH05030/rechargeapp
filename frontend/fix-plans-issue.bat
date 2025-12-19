@echo off
echo ========================================
echo QuickTopUp Plans Issue Fix Script
echo ========================================
echo.

echo Step 1: Checking MongoDB connection...
cd backend
node test-plans.js
if %errorlevel% neq 0 (
    echo ERROR: MongoDB connection failed!
    echo Please ensure MongoDB is running locally.
    pause
    exit /b 1
)

echo.
echo Step 2: Resetting database with fresh data...
npm run reset-users
if %errorlevel% neq 0 (
    echo ERROR: Database reset failed!
    pause
    exit /b 1
)

echo.
echo Step 3: Testing plans API...
node test-plans.js

echo.
echo ========================================
echo Fix completed! Now start the servers:
echo ========================================
echo 1. Backend: cd backend && npm run dev
echo 2. Frontend: npm run dev (in new terminal)
echo.
echo Or use: npm run start-all
echo ========================================
pause