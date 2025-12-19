import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import Plans from './pages/Plans'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminDashboard from './pages/AdminDashboard'
import AdminManagement from './pages/AdminManagement'
import UserDashboard from './pages/UserDashboard'
import ManagePlans from './pages/ManagePlans'
import RechargeHistory from './pages/RechargeHistory'
import RechargePage from './pages/RechargePage'
import About from './pages/About'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<About />} />
              
              <Route path="/admin" element={
                <ProtectedRoute role="admin">
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              
              <Route path="/admin/plans" element={
                <ProtectedRoute role="admin">
                  <ManagePlans />
                </ProtectedRoute>
              } />
              
              <Route path="/admin/history" element={
                <ProtectedRoute role="admin">
                  <RechargeHistory />
                </ProtectedRoute>
              } />
              
              <Route path="/admin/manage-admins" element={
                <ProtectedRoute role="admin">
                  <AdminManagement />
                </ProtectedRoute>
              } />
              
              <Route path="/user" element={
                <ProtectedRoute role="user">
                  <UserDashboard />
                </ProtectedRoute>
              } />
              
              <Route path="/user/recharge" element={
                <ProtectedRoute>
                  <RechargePage />
                </ProtectedRoute>
              } />
              
              <Route path="/user/history" element={
                <ProtectedRoute role="user">
                  <RechargeHistory />
                </ProtectedRoute>
              } />
              
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App