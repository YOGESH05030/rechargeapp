import { useState, useEffect } from 'react'
import { plansAPI } from '../api/api'

export const usePlans = () => {
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchPlans = async (retryCount = 0) => {
    try {
      setLoading(true)
      setError(null)
      console.log('📋 Frontend: Fetching plans from API...')
      
      // Test backend connection first
      try {
        const healthResponse = await fetch('http://localhost:5000/api/health', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        })
        if (!healthResponse.ok) {
          throw new Error(`Backend responded with status: ${healthResponse.status}`)
        }
        console.log('✅ Backend connection successful')
      } catch (connError) {
        console.error('❌ Backend connection failed:', connError)
        throw new Error('Backend server not running or unreachable. Please start the server.')
      }
      
      const response = await plansAPI.getAll()
      console.log(`✅ Fetched ${response.data.length} plans from API`)
      setPlans(response.data || [])
    } catch (err) {
      console.error('❌ Error fetching plans:', err)
      
      let errorMessage = 'Failed to fetch plans'
      
      if (err.message.includes('Backend server')) {
        errorMessage = err.message
      } else if (err.response?.status === 503) {
        errorMessage = 'Database connection unavailable. Please wait and try again.'
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message
      } else if (err.code === 'ECONNREFUSED') {
        errorMessage = 'Cannot connect to server. Please ensure backend is running on port 5000.'
      } else {
        errorMessage = err.message || 'Unknown error occurred'
      }
      
      setError(errorMessage)
      
      // Retry logic for connection issues
      if (retryCount < 2 && (err.response?.status === 503 || err.code === 'ECONNREFUSED')) {
        console.log(`🔄 Retrying in 3 seconds... (attempt ${retryCount + 1}/3)`)
        setTimeout(() => fetchPlans(retryCount + 1), 3000)
        return
      }
    } finally {
      setLoading(false)
    }
  }

  const addPlan = async (planData) => {
    try {
      const response = await plansAPI.create(planData)
      setPlans(prev => [...prev, response.data])
      return response.data
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      throw err
    }
  }

  const updatePlan = async (id, planData) => {
    try {
      const response = await plansAPI.update(id, planData)
      setPlans(prev => prev.map(plan => plan._id === id ? response.data : plan))
      return response.data
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      throw err
    }
  }

  const deletePlan = async (id) => {
    try {
      await plansAPI.delete(id)
      setPlans(prev => prev.filter(plan => plan._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || err.message)
      throw err
    }
  }

  useEffect(() => {
    fetchPlans()
  }, [])

  return {
    plans,
    loading,
    error,
    addPlan,
    updatePlan,
    deletePlan,
    refetch: fetchPlans
  }
}