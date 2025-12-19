import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import ImageIcon from './ImageIcon'

// Import all custom icon images
import mobileRechargeIcon from '../assets/images/recharge-icon.svg'
import homeIcon from '../assets/images/home-icon.svg'
import settingsIcon from '../assets/images/settings-icon.svg'
import historyIcon from '../assets/images/history-icon.svg'
import usersIcon from '../assets/images/users-icon.svg'
import themeIcon from '../assets/images/theme-icon.svg'
import logoutIcon from '../assets/images/logout-icon.svg'
import menuIcon from '../assets/images/menu-icon.svg'
import closeIcon from '../assets/images/close-icon.svg'
import { useState } from 'react'

const Navbar = () => {
  const { user, logout } = useAuth()
  const { nextTheme, theme } = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const publicNavItems = [
    { path: '/', label: 'Home', icon: () => <ImageIcon src={homeIcon} alt="Home" className="h-5 w-5" /> },
    { path: '/plans', label: 'Plans', icon: () => <ImageIcon src={mobileRechargeIcon} alt="Plans" className="h-5 w-5" /> },
  ]

  const adminNavItems = [
    { path: '/admin', label: 'Dashboard', icon: () => <ImageIcon src={homeIcon} alt="Dashboard" className="h-5 w-5" /> },
    { path: '/admin/plans', label: 'Manage Plans', icon: () => <ImageIcon src={settingsIcon} alt="Manage Plans" className="h-5 w-5" /> },
    { path: '/admin/history', label: 'All History', icon: () => <ImageIcon src={historyIcon} alt="History" className="h-5 w-5" /> },
    { path: '/admin/manage-admins', label: 'Manage Admins', icon: () => <ImageIcon src={usersIcon} alt="Manage Admins" className="h-5 w-5" /> },
  ]

  const userNavItems = [
    { path: '/user', label: 'Dashboard', icon: () => <ImageIcon src={homeIcon} alt="Dashboard" className="h-5 w-5" /> },
    { path: '/user/recharge', label: 'Recharge', icon: () => <ImageIcon src={mobileRechargeIcon} alt="Recharge" className="h-5 w-5" /> },
    { path: '/user/history', label: 'My History', icon: () => <ImageIcon src={historyIcon} alt="History" className="h-5 w-5" /> },
  ]

  const getNavItems = () => {
    if (!user) return publicNavItems
    return user.role === 'admin' ? adminNavItems : userNavItems
  }

  const navItems = getNavItems()

  return (
    <nav className={`bg-gradient-to-r ${theme.card} backdrop-blur-2xl border-b ${theme.border} sticky top-0 z-50 shadow-2xl`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to={user ? (user.role === 'admin' ? '/admin' : '/user') : '/'} className="flex items-center space-x-4 group">
            <div className="relative">
              <div className={`p-3 bg-gradient-to-r ${theme.accent} rounded-2xl shadow-lg group-hover:shadow-purple-500/50 transition-all`}>
                <ImageIcon src={mobileRechargeIcon} alt="QuickTopUp" className="h-8 w-8" />
              </div>
              <div className={`absolute -inset-1 bg-gradient-to-r ${theme.accent} rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity`}></div>
            </div>
            <div>
              <span className={`text-3xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
                QuickTopUp
              </span>
              <p className={`${theme.text} text-sm font-bold -mt-1`}>Lightning Fast Recharge</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                  location.pathname === item.path
                    ? `bg-gradient-to-r ${theme.accent} text-white shadow-lg`
                    : `${theme.text} hover:text-white hover:bg-purple-800/50`
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={nextTheme}
              className={`p-3 bg-purple-800/50 hover:bg-purple-700/50 rounded-2xl border ${theme.border} transition-all transform hover:scale-105`}
            >
              <ImageIcon src={themeIcon} alt="Theme" className="h-6 w-6" />
            </button>

            {user ? (
              <>
                {/* User Info - Desktop */}
                <div className={`hidden md:flex items-center space-x-4 px-6 py-3 bg-purple-800/50 rounded-2xl border ${theme.border}`}>
                  <div className={`p-2 bg-gradient-to-r ${theme.accent} rounded-xl`}>
                    <ImageIcon src={usersIcon} alt="User" className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-white font-bold block">{user.name}</span>
                    <span className={`px-3 py-1 bg-gradient-to-r ${theme.accent}/20 ${theme.text} text-xs rounded-lg font-bold border ${theme.border}`}>
                      {user.role.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500/20 to-pink-500/20 hover:from-red-500/30 hover:to-pink-500/30 border border-red-400/30 rounded-2xl text-red-400 hover:text-red-300 transition-all transform hover:scale-105"
                >
                  <ImageIcon src={logoutIcon} alt="Logout" className="h-5 w-5" />
                  <span className="hidden md:block font-bold">Logout</span>
                </button>
              </>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <Link
                  to="/login"
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all transform hover:scale-105"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold rounded-2xl transition-all transform hover:scale-105"
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-3 bg-purple-800/50 rounded-2xl border border-purple-400/30"
            >
              {mobileMenuOpen ? <ImageIcon src={closeIcon} alt="Close" className="h-6 w-6" /> : <ImageIcon src={menuIcon} alt="Menu" className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-purple-400/30">
            <div className="space-y-2">
              {/* Navigation Items - Mobile */}
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-2xl font-bold transition-all ${
                    location.pathname === item.path
                      ? `bg-gradient-to-r ${theme.accent} text-white`
                      : `${theme.text} hover:text-white hover:bg-purple-800/50`
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </Link>
              ))}

              {/* User Section - Mobile */}
              {user ? (
                <div className="border-t border-purple-400/30 pt-4 mt-4">
                  <div className={`flex items-center space-x-4 px-4 py-3 bg-purple-800/30 rounded-2xl mb-4 border ${theme.border}`}>
                    <div className={`p-2 bg-gradient-to-r ${theme.accent} rounded-xl`}>
                      <ImageIcon src={usersIcon} alt="User" className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-white font-bold block">{user.name}</span>
                      <span className={`px-3 py-1 bg-gradient-to-r ${theme.accent}/20 ${theme.text} text-xs rounded-lg font-bold border ${theme.border}`}>
                        {user.role.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 w-full px-4 py-3 bg-gradient-to-r from-red-500/20 to-pink-500/20 border border-red-400/30 rounded-2xl text-red-400 font-bold transition-all"
                  >
                    <ImageIcon src={logoutIcon} alt="Logout" className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="border-t border-purple-400/30 pt-4 mt-4 space-y-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-2xl transition-all"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-2xl transition-all"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar