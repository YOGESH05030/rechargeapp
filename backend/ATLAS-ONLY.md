# QuickTopUp - MongoDB Atlas Only

## ✅ Configuration
- **Database**: MongoDB Atlas (Cloud Only)
- **Connection**: `mongodb+srv://admin:admin123@m0.ecbpcub.mongodb.net/quicktopup`
- **No Local Database**: All local DB files removed

## 🚀 Start Application
```bash
# Backend
cd backend
npm start

# Frontend
npm run dev
```

## 🔧 Atlas Commands
```bash
# Test Atlas connection
npm run test-atlas

# Force Atlas connection test
npm run force-atlas

# Reset users in Atlas
npm run reset-users
```

## 📊 Atlas Database
- **Host**: ac-ocs6a84-shard-00-00.ecbpcub.mongodb.net
- **Database**: quicktopup
- **Collections**: users, plans, recharges

## ⚠️ Requirements
- Internet connection required
- IP must be whitelisted in Atlas (0.0.0.0/0)
- Atlas user: admin / admin123