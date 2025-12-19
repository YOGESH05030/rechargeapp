import axios from 'axios'

// Backend API URL resolver (supports Render/production + local dev)
const resolveBaseUrl = () => {
  const envUrl = (
    import.meta?.env?.VITE_API_URL ||
    import.meta?.env?.VITE_BACKEND_URL ||
    import.meta?.env?.VITE_RENDER_BACKEND_URL ||
    (typeof window !== 'undefined' ? window.__BACKEND_URL__ : undefined)
  )
  if (envUrl) {
    return envUrl.replace(/\/$/, '')
  }

  if (typeof window !== 'undefined') {
    const origin = window.location.origin.replace(/\/$/, '')
    const isLocal = origin.includes('localhost') || origin.includes('127.0.0.1')

    // In local development, talk to local backend
    return isLocal ? 'https://rechargeapp-bcrh.onrender.com' : `${origin}/api`
  }

  return 'https://rechargeapp-bcrh.onrender.com'
}

export const API_BASE_URL = resolveBaseUrl()

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false
})

// Response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Success: ${response.config.method?.toUpperCase()} ${response.config.url}`, response.data)
    return response
  },
  (error) => {
    console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, {
      status: error.response?.status,
      message: error.response?.data?.message || error.message,
      data: error.response?.data
    })
    return Promise.reject(error)
  }
)

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Plans API
export const plansAPI = {
  getAll: () => api.get('/plans'),
  create: (plan) => api.post('/plans', plan),
  update: (id, plan) => api.put(`/plans/${id}`, plan),
  delete: (id) => api.delete(`/plans/${id}`),
}

// Recharges API
export const rechargesAPI = {
  getAll: () => api.get('/recharges'),
  create: (recharge) => api.post('/recharges', recharge),
  getByUser: (userEmail) => api.get(`/recharges?userEmail=${userEmail}`),
}

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
}

export const healthCheck = () => api.get('/health')

// Test connection function
export const testConnection = async () => {
  try {
    await healthCheck()
    console.log('✅ Backend connection successful')
    return true
  } catch (error) {
    console.error('❌ Backend connection failed:', error.message)
    console.log(`💡 Make sure backend server is reachable at ${API_BASE_URL}`)
    return false
  }
}

// Default plans data
export const defaultPlans = [
  { title: "Basic Talk Time", amount: 10, validity: "7 days", description: "Basic talk time for emergency calls" },
  { title: "Quick Chat", amount: 25, validity: "15 days", description: "Perfect for quick conversations" },
  { title: "Daily Essential", amount: 50, validity: "30 days", description: "Essential daily communication needs" },
  { title: "Weekly Wonder", amount: 75, validity: "7 days", description: "High-speed data for a week" },
  { title: "Monthly Basic", amount: 100, validity: "30 days", description: "Basic monthly plan with calls and data" },
  { title: "Student Special", amount: 149, validity: "28 days", description: "Special discount for students" },
  { title: "Data Booster", amount: 199, validity: "30 days", description: "2GB high-speed data" },
  { title: "Talk More", amount: 249, validity: "30 days", description: "Unlimited local calls" },
  { title: "Smart Connect", amount: 299, validity: "30 days", description: "4GB data + unlimited calls" },
  { title: "Family Pack", amount: 399, validity: "30 days", description: "Perfect for family usage" },
  { title: "Business Pro", amount: 499, validity: "30 days", description: "Professional business plan" },
  { title: "Data Unlimited", amount: 599, validity: "30 days", description: "Unlimited high-speed data" },
  { title: "Premium Plus", amount: 699, validity: "45 days", description: "Premium features with extended validity" },
  { title: "Super Saver", amount: 799, validity: "60 days", description: "Long validity with great benefits" },
  { title: "Ultimate Freedom", amount: 999, validity: "84 days", description: "Ultimate freedom with all benefits" },
  { title: "Yearly Basic", amount: 1499, validity: "365 days", description: "Basic yearly plan" },
  { title: "Yearly Premium", amount: 2999, validity: "365 days", description: "Premium yearly plan with unlimited benefits" },
  { title: "International Roaming", amount: 1999, validity: "30 days", description: "International roaming pack" },
  { title: "Gaming Special", amount: 399, validity: "30 days", description: "Low latency for gaming" },
  { title: "Video Streaming", amount: 449, validity: "30 days", description: "Optimized for video streaming" }
]

// Initialize data
export const initializeData = async () => {
  try {
    const connected = await testConnection()
    if (connected) {
      return { success: true, source: 'api' }
    } else {
      return { success: false, error: 'Backend not available' }
    }
  } catch (error) {
    console.error('Error initializing data:', error)
    return { success: false, error: error.message }
  }
}

