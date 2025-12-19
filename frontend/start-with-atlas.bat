@echo off
echo ========================================
echo QuickTopUp - Starting with MongoDB Atlas
echo ========================================
echo.

echo Checking Atlas connection...
cd backend

echo Testing MongoDB Atlas connection...
node -e "
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
mongoose.connect(process.env.MONGODB_URI, {serverSelectionTimeoutMS: 10000})
  .then(() => { console.log('✅ Atlas connection successful'); process.exit(0); })
  .catch(err => { console.error('❌ Atlas connection failed:', err.message); process.exit(1); });
"

if %errorlevel% neq 0 (
    echo.
    echo ❌ MongoDB Atlas connection failed!
    echo 💡 Possible solutions:
    echo 1. Check your internet connection
    echo 2. Verify IP whitelist in MongoDB Atlas
    echo 3. Check database credentials
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Atlas connected! Starting backend server...
echo Backend will be available at: http://localhost:5000
echo API endpoints:
echo - http://localhost:5000/api/health
echo - http://localhost:5000/api/plans
echo - http://localhost:5000/api/test-plans
echo.

start "QuickTopUp Backend" cmd /k "npm run dev"

echo.
echo Backend started! Now start frontend in another terminal:
echo cd d:\mern\quicktopup5
echo npm run dev
echo.
pause