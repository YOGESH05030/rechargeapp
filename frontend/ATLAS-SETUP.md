# MongoDB Atlas Setup Guide

## ✅ Your Current Configuration:
- **Connection String**: `mongodb+srv://admin1:admin123@m0.ecbpcub.mongodb.net/quicktopup`
- **Database**: `quicktopup`
- **User**: `admin1`
- **Password**: `admin123`

## 🔧 Required Atlas Configuration:

### 1. Network Access (CRITICAL)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com/)
2. Login to your account
3. Select your project/cluster
4. Click **"Network Access"** (left sidebar)
5. Click **"+ ADD IP ADDRESS"**
6. Select **"ALLOW ACCESS FROM ANYWHERE"**
7. IP Address: `0.0.0.0/0`
8. Comment: `Development Access`
9. Click **"Confirm"**

### 2. Database User Verification
1. Click **"Database Access"** (left sidebar)
2. Verify user `admin1` exists
3. Password should be `admin123`
4. Role: **"Atlas admin"** or **"Read and write to any database"**

### 3. Test Connection
```bash
cd backend
npm start
```

### 4. Initialize Database
```bash
cd backend
npm run reset-users
```

## 🚀 Start Application
```bash
# Option 1: Both servers
npm run start-all

# Option 2: Manual
# Terminal 1
cd backend && npm start

# Terminal 2  
npm run dev
```

## 🔑 Login Credentials
- **Admin**: admin@quicktopup.com / admin123
- **User**: user1@topup.com / user123

## ⚠️ If Connection Fails:
1. **Check IP Whitelist**: Must be `0.0.0.0/0`
2. **Verify Credentials**: admin1 / admin123
3. **Check Internet**: Atlas requires internet connection
4. **Wait 2-3 minutes**: IP whitelist takes time to activate