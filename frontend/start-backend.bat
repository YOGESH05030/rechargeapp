@echo off
echo Starting QuickTopUp Backend Server...
cd backend
echo.
echo Backend server starting on http://localhost:5000
echo API endpoints will be available at:
echo - http://localhost:5000/api/health
echo - http://localhost:5000/api/plans
echo - http://localhost:5000/api/auth/login
echo.
npm run dev