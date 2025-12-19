# QuickTopUp Setup Guide

## 🚀 Quick Start

### Option 1: Automatic Start (Windows)
```bash
# Double-click start.bat or run:
start.bat
```

### Option 2: Manual Start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
npm run dev
```

### Option 3: Concurrent Start
```bash
npm run start-all
```

## 🔧 MongoDB Atlas Setup

### 1. Network Access (CRITICAL)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Click **Network Access** → **Add IP Address**
3. Choose **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **Confirm**

### 2. Database User
1. Click **Database Access**
2. Ensure user `admin1` exists with password `admin123`
3. Role: **"Read and write to any database"**

### 3. Connection String
Current: `mongodb+srv://admin1:admin123@m0.ecbpcub.mongodb.net/quicktopup`

## 📱 Application URLs

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000  
- **API Health**: http://localhost:5000/api/health

## 🔑 Login Credentials

**Admin**: admin@quicktopup.com / admin123
**User**: user1@topup.com / user123

## 🛠️ Troubleshooting

### MongoDB Connection Issues
```bash
cd backend
npm run reset-users
```

### Port Issues
- Backend: Change PORT in `.env`
- Frontend: Change in `vite.config.js`

### API Connection Issues
- Check `src/api/api.js` BASE_URL
- Ensure backend is running on port 5000