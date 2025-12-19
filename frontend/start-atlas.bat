@echo off
echo ========================================
echo QuickTopUp - MongoDB Atlas Setup
echo ========================================
echo.

echo 🔍 Testing Atlas connection...
cd backend
node test-atlas.js

echo.
echo 🚀 Starting backend server with Atlas...
echo.
echo 📋 Server will be available at:
echo   - Backend: http://localhost:5000
echo   - Health Check: http://localhost:5000/api/health
echo   - Plans API: http://localhost:5000/api/plans
echo.
echo 💡 If connection fails:
echo   1. Check MongoDB Atlas Network Access
echo   2. Add your IP address (or 0.0.0.0/0 for all IPs)
echo   3. Wait 2-3 minutes for changes to take effect
echo.

start "QuickTopUp Backend (Atlas)" cmd /k "npm run dev"

echo ✅ Backend started! 
echo.
echo 🌐 Now start the frontend:
echo   cd ..
echo   npm run dev
echo.
pause