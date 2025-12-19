import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../api/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}



export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('quicktopup_user')
    const token = localStorage.getItem('token')
    if (savedUser && token) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      console.log('🔐 Frontend login attempt:', { email, password })
      
      // Test backend connection first
      try {
        await fetch('http://localhost:5000/api/health')
      } catch (connError) {
        console.error('❌ Backend connection failed')
        return { 
          success: false, 
          message: 'Backend server not running. Please start the server and try again.' 
        }
      }
      
      const response = await authAPI.login({ email, password })
      console.log('✅ Login response:', response.data)
      
      const { token, user: userData } = response.data
      
      setUser(userData)
      localStorage.setItem('quicktopup_user', JSON.stringify(userData))
      localStorage.setItem('token', token)
      
      return { success: true, user: userData }
    } catch (error) {
      console.error('❌ Login error:', error)
      console.error('Error response:', error.response?.data)
      
      let errorMessage = 'Login failed'
      
      if (error.code === 'ECONNREFUSED' || error.message.includes('Network Error')) {
        errorMessage = 'Cannot connect to server. Please make sure the backend is running.'
      } else if (error.response?.status === 400) {
        errorMessage = 'Invalid email or password. Try running database reset if needed.'
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message
      }
      
      return { 
        success: false, 
        message: errorMessage
      }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('quicktopup_user')
    localStorage.removeItem('token')
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}