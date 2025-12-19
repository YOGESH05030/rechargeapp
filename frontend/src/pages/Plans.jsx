import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Smartphone, CreditCard, Clock, Shield, Star, Wifi, ArrowRight, Filter } from 'lucide-react'
import { plansAPI } from '../api/api'
import { useTheme } from '../context/ThemeContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Plans = () => {
  const { theme } = useTheme()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      console.log('📋 Plans page: Fetching plans...')
      
      // Test backend connection
      try {
        await fetch('http://localhost:5000/api/health')
        console.log('✅ Backend connection successful')
      } catch (connError) {
        console.error('❌ Backend not running')
        setPlans([])
        setLoading(false)
        return
      }
      
      const response = await plansAPI.getAll()
      console.log(`✅ Loaded ${response.data.length} plans`)
      setPlans(response.data)
    } catch (error) {
      console.error('❌ Error fetching plans:', error)
      setPlans([])
    } finally {
      setLoading(false)
    }
  }

  const filteredPlans = plans.filter(plan => {
    if (filter === 'all') return true
    if (filter === 'popular') return plan.amount >= 100 && plan.amount <= 500
    if (filter === 'data') return plan.description.toLowerCase().includes('data')
    if (filter === 'talk') return plan.description.toLowerCase().includes('call') || plan.description.toLowerCase().includes('talk')
    return true
  })

  if (loading) {
    return (
      <div className={`min-h-screen bg-gradient-to-br ${theme.bg}`}>
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className={`animate-spin rounded-full h-16 w-16 border-4 ${theme.text} border-t-transparent`}></div>
        </div>
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg}`}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className={`p-4 bg-gradient-to-r ${theme.accent} rounded-full`}>
                <Smartphone className="h-12 w-12 text-white" />
              </div>
              <div className={`absolute -inset-2 bg-gradient-to-r ${theme.accent} rounded-full blur opacity-30 animate-pulse`}></div>
            </div>
          </div>
          
          <h1 className={`text-5xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent mb-4`}>
            All Recharge Plans
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Choose the perfect plan for your mobile needs
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {[
            { key: 'all', label: 'All Plans', icon: CreditCard },
            { key: 'popular', label: 'Popular', icon: Star },
            { key: 'data', label: 'Data Plans', icon: Wifi },
            { key: 'talk', label: 'Talk Plans', icon: Smartphone }
          ].map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-bold transition-all transform hover:scale-105 ${
                filter === key
                  ? `bg-gradient-to-r ${theme.accent} text-white shadow-lg`
                  : 'bg-white/10 backdrop-blur-sm text-gray-300 border border-white/20 hover:bg-white/20'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          ))}
        </motion.div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlans.map((plan, index) => (
            <motion.div
              key={plan._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              className={`relative p-6 bg-gradient-to-br ${theme.card} backdrop-blur-xl border ${theme.border} rounded-3xl hover:scale-105 transition-all group`}
            >
              {/* Premium Badge */}
              {plan.amount >= 500 && (
                <div className="absolute -top-2 -right-2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold rounded-full">
                  PREMIUM
                </div>
              )}

              {/* Plan Icon */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 bg-gradient-to-r ${theme.accent} rounded-xl`}>
                  <Star className="h-6 w-6 text-white" />
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent`}>
                    ₹{plan.amount}
                  </div>
                </div>
              </div>

              {/* Plan Details */}
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                {plan.title}
              </h3>

              <div className={`flex items-center ${theme.text} mb-3`}>
                <Clock className={`h-4 w-4 mr-2 ${theme.text}`} />
                <span className="font-medium">{plan.validity}</span>
              </div>

              <div className="flex items-start mb-6">
                <Shield className={`h-4 w-4 mr-2 mt-0.5 ${theme.text}`} />
                <p className={`${theme.text} text-sm leading-relaxed`}>{plan.description}</p>
              </div>

              {/* Recharge Button */}
              <Link
                to="/login"
                className={`w-full flex items-center justify-center space-x-2 py-3 bg-gradient-to-r ${theme.accent} text-white font-bold rounded-xl transition-all transform hover:scale-105`}
              >
                <span>Recharge Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* No Plans Message */}
        {filteredPlans.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">No Plans Found</h3>
            <p className="text-gray-400">Try adjusting your filter to see more plans</p>
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`text-center mt-20 p-8 bg-gradient-to-r ${theme.card} rounded-3xl border ${theme.border}`}
        >
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Recharge?</h2>
          <p className="text-gray-300 mb-6">Sign in to start recharging with these amazing plans</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className={`px-8 py-4 bg-gradient-to-r ${theme.accent} text-white font-bold rounded-2xl hover:scale-105 transition-transform`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
            >
              Create Account
            </Link>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  )
}

export default Plans