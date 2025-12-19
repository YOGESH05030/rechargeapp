import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Smartphone, Zap, Shield, Clock, Star, ArrowRight, Users, CheckCircle } from 'lucide-react'
import { plansAPI } from '../api/api'
import { useTheme } from '../context/ThemeContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ModernCard from '../components/ModernCard'
import GradientButton from '../components/GradientButton'
import BackgroundPattern from '../components/BackgroundPattern'

const Home = () => {
  const { theme } = useTheme()
  const [plans, setPlans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPlans()
  }, [])

  const fetchPlans = async () => {
    try {
      const response = await plansAPI.getAll()
      setPlans(response.data.slice(0, 6)) // Show only 6 plans on home
    } catch (error) {
      console.error('Error fetching plans:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: Zap,
      title: "Instant Recharge",
      description: "Lightning fast mobile recharges in seconds"
    },
    {
      icon: Shield,
      title: "100% Secure",
      description: "Bank-grade security for all transactions"
    },
    {
      icon: Clock,
      title: "24/7 Service",
      description: "Available round the clock for your convenience"
    },
    {
      icon: Users,
      title: "Multi-Operator",
      description: "Support for all major network providers"
    }
  ]

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg} relative`}>
      <BackgroundPattern variant="default" />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24">
        <BackgroundPattern variant="hero" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 via-transparent to-blue-900/50"></div>
        <div className="relative max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className={`p-6 bg-gradient-to-r ${theme.accent} rounded-full`}>
                  <Smartphone className="h-16 w-16 text-white" />
                </div>
                <div className={`absolute -inset-4 bg-gradient-to-r ${theme.accent} rounded-full blur opacity-30 animate-pulse`}></div>
              </div>
            </div>
            
            <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6 tracking-tight">
              QuickTopUp
            </h1>
            
            <p className="text-2xl md:text-3xl text-gray-200 mb-10 max-w-4xl mx-auto font-light leading-relaxed">
              India's <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text font-semibold">fastest</span> mobile recharge platform. 
              <br className="hidden md:block" />
              Instant recharges, premium plans, and unbeatable convenience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/plans">
                <GradientButton variant="primary" size="lg">
                  View All Plans
                </GradientButton>
              </Link>
              <Link to="/login">
                <GradientButton variant="secondary" size="lg">
                  Start Recharging
                </GradientButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-black/20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">Why Choose QuickTopUp?</h2>
            <p className="text-gray-300 text-lg">Experience the future of mobile recharging</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ModernCard className="text-center p-8">
                <div className="flex justify-center mb-4">
                  <div className={`p-4 bg-gradient-to-r ${theme.accent} rounded-2xl`}>
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
                </ModernCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Plans Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-white mb-4">Popular Plans</h2>
            <p className="text-gray-300 text-lg">Choose from our most loved recharge plans</p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan._id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <ModernCard className="p-8" glow={plan.amount >= 500}>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 bg-gradient-to-r ${theme.accent} rounded-xl`}>
                      <Star className="h-6 w-6 text-white" />
                    </div>
                    {plan.amount >= 500 && (
                      <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-black text-xs font-bold rounded-full">
                        PREMIUM
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{plan.title}</h3>
                  <div className={`text-3xl font-black bg-gradient-to-r ${theme.accent} bg-clip-text text-transparent mb-2`}>
                    ₹{plan.amount}
                  </div>
                  <div className="flex items-center text-gray-300 mb-3">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{plan.validity}</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4">{plan.description}</p>
                  
                  <Link to="/login" className="block w-full">
                    <GradientButton 
                      variant={plan.amount >= 500 ? "accent" : "primary"}
                      className="w-full"
                      icon={ArrowRight}
                    >
                      Recharge Now
                    </GradientButton>
                  </Link>
                  </ModernCard>
                </motion.div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/plans"
              className={`inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r ${theme.accent} text-white font-bold rounded-2xl hover:scale-105 transition-transform`}
            >
              <span>View All Plans</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/50 to-blue-900/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-black text-white mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of satisfied customers and experience hassle-free mobile recharging
            </p>
            <Link
              to="/register"
              className={`inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r ${theme.accent} text-white font-bold rounded-2xl hover:scale-105 transition-transform shadow-lg`}
            >
              <span>Create Account</span>
              <CheckCircle className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default Home