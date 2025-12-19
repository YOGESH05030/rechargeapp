# QuickTopUp - Mobile Recharge Platform

A complete React + Vite + Tailwind CSS mobile recharge platform with admin and user dashboards.

## 🚀 Features

### Admin Features
- **Admin Login**: admin@quicktopup.com / admin123
- **Plan Management**: Create, edit, delete recharge plans
- **Recharge History**: View all user recharge transactions
- **Dashboard**: Statistics and overview

### User Features
- **User Login**: user1@topup.com / user123 (user2, user3 also available)
- **Browse Plans**: View all available recharge plans
- **Mobile Recharge**: Recharge with mobile number validation
- **Personal History**: View personal recharge history

### Technical Features
- ✅ React + Vite + Tailwind CSS
- ✅ Node.js + Express + MongoDB backend
- ✅ JWT authentication with bcrypt
- ✅ Dark Mode with persistence
- ✅ Glassmorphism UI design
- ✅ Framer Motion animations
- ✅ MongoDB Atlas & Local integration
- ✅ Role-based authentication
- ✅ Mobile number validation
- ✅ Responsive design
- ✅ RESTful API architecture

## 🛠️ Setup Instructions

### 1. Database Setup
**Option A: MongoDB Atlas (Cloud)**
1. Update `.env` with your Atlas connection string
2. Ensure network access is configured

**Option B: Local MongoDB**
1. Install MongoDB Community Server
2. Install MongoDB Compass (GUI tool)
3. Start MongoDB service

### 2. Start Application
```bash
# Backend
cd backend
npm install
npm run reset-users  # Reset users if needed
npm run dev

# Frontend (new terminal)
cd ..
npm install
npm run dev
```

### 3. Quick Start
```bash
# Start both servers at once
npm run start-all

# Or start manually in separate terminals:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
npm run dev
```

## 📱 Login Credentials

**IMPORTANT**: Run user reset first if login fails

- **Admin**: admin@quicktopup.com / admin123
- **Users**: user1@topup.com, user2@topup.com, user3@topup.com / user123

### If Login Fails:
```bash
cd backend
npm run reset-users
npm run dev
```

## 🏗️ Project Structure

```
quicktopup5/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Plan.js
│   │   └── Recharge.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── plans.js
│   │   └── recharges.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── .env
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── AdminDashboard.jsx
│   │   ├── UserDashboard.jsx
│   │   ├── ManagePlans.jsx
│   │   ├── RechargePage.jsx
│   │   └── RechargeHistory.jsx
│   ├── api/
│   │   └── api.js
│   ├── hooks/
│   │   ├── usePlans.js
│   │   └── useRecharges.js
│   └── App.jsx
```

## 🎨 UI Features

- **Glassmorphism Design**: Modern glass-like cards and components
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Layout**: Works on all device sizes
- **Smooth Animations**: Framer Motion powered transitions
- **Gradient Backgrounds**: Beautiful gradient color schemes

## 🔧 Key Functionalities

### Authentication
- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Secure token storage

### Plan Management (Admin)
- CRUD operations for recharge plans
- Auto-seeding of 20 default plans
- Real-time updates

### Recharge System (User)
- Mobile number validation (10 digits, starts with 6-9)
- Plan selection interface
- Instant recharge processing
- Success notifications

### History Tracking
- Persistent storage in MongoDB
- Filter by date ranges
- Search functionality
- Admin can view all transactions
- Users see only their transactions

## 🚀 Development Ready

The project supports both MongoDB Atlas (cloud) and local MongoDB. Data is stored in the 'quicktopup' database.

## 📦 Dependencies

### Frontend
- **React 18**: Modern React with hooks
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API calls
- **Framer Motion**: Animation library
- **Lucide React**: Beautiful icons

### Backend
- **Express**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **JWT**: Authentication tokens
- **Bcrypt**: Password hashing
- **CORS**: Cross-origin requests

## 🔒 Security Features

- JWT authentication with bcrypt
- Role-based access control
- Input validation
- CORS configuration

## 🔧 Troubleshooting

### Login Failed / No Plans Showing
```bash
cd backend
npm run reset-users
npm run dev
```

### Database Connection Issues
**For MongoDB Atlas:**
1. Check connection string in `.env`
2. Verify network access in Atlas dashboard
3. Ensure correct username/password

**For Local MongoDB:**
1. Start MongoDB service: `net start MongoDB`
2. Or manual start: `"C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath "C:\data\db"`
3. Create data directory if missing: `mkdir C:\data\db`

### Quick Reset
```bash
# Backend
cd backend
npm run reset-users
npm run dev

# Frontend (new terminal)
cd ..
npm run dev
```

---

**Ready to use!** Install MongoDB, run `npm run start-all`, and start coding!