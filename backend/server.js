import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

import authRoutes from './routes/auth.js'
import planRoutes from './routes/plans.js'
import rechargeRoutes from './routes/recharges.js'

import { initializeDatabase } from './utils/database.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}))
app.use(express.json())

// Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body)
  next()
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/plans', planRoutes)
app.use('/api/recharges', rechargeRoutes)

// Health check with Atlas status
app.get('/api/health', async (req, res) => {
  const status = {
    message: 'QuickTopUp Backend is running!',
    server: 'online',
    database: isConnected ? 'connected' : 'disconnected',
    atlas: isConnected ? 'connected' : 'connecting'
  }
  
  if (!isConnected) {
    status.issue = 'Atlas connection pending - check IP whitelist'
    status.solution = 'Add your IP to MongoDB Atlas Network Access'
  }
  
  res.json(status)
})

// Test plans endpoint
app.get('/api/test-plans', async (req, res) => {
  try {
    const Plan = (await import('./models/Plan.js')).default
    const planCount = await Plan.countDocuments()
    const plans = await Plan.find().limit(3)
    res.json({ 
      message: 'Plans API test successful',
      planCount,
      samplePlans: plans.map(p => ({ title: p.title, amount: p.amount }))
    })
  } catch (error) {
    res.status(500).json({ message: 'Plans API test failed', error: error.message })
  }
})

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'QuickTopUp Backend API', 
    status: 'running',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      plans: '/api/plans',
      recharges: '/api/recharges'
    }
  })
})



// MongoDB Atlas Connection
console.log('🔗 Connecting to MongoDB Atlas (Cloud Database Only)...')

let isConnected = false
let connectionAttempts = 0
const maxRetries = 3

mongoose.connection.on('connected', () => {
  console.log('✅ Connected to MongoDB Atlas (Cloud) successfully!')
  console.log('📊 Database:', mongoose.connection.name)
  isConnected = true
  connectionAttempts = 0
  initializeDatabase()
})

mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB Atlas error:', error.message)
  isConnected = false
})

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB Atlas (Cloud) disconnected')
  isConnected = false
})

// Atlas connection with retry
const connectAtlas = async () => {
  try {
    connectionAttempts++
    console.log(`🔄 Atlas attempt ${connectionAttempts}/${maxRetries}...`)
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 60000,
      connectTimeoutMS: 30000,
      maxPoolSize: 10,
      minPoolSize: 5,
      maxIdleTimeMS: 30000,
      waitQueueTimeoutMS: 5000,
      retryWrites: true,
      w: 'majority'
    })
  } catch (error) {
    console.error(`❌ Attempt ${connectionAttempts} failed:`, error.message)
    
    if (connectionAttempts < maxRetries) {
      console.log('⏳ Retrying in 5 seconds...')
      setTimeout(connectAtlas, 5000)
    } else {
      console.error('🚨 ATLAS CONNECTION FAILED!')
      console.log('💡 Atlas Setup: IP whitelist (0.0.0.0/0), credentials (admin/admin123), internet connection')
    }
  }
}

// Atlas-only connection check
app.use((req, res, next) => {
  if (!isConnected && req.path.startsWith('/api/') && req.path !== '/api/health') {
    return res.status(503).json({ 
      message: 'MongoDB Atlas unavailable',
      error: 'Check Atlas connection and IP whitelist'
    })
  }
  next()
})

connectAtlas()

const server = app.listen(PORT, () => {
  console.log(`\n✅ QuickTopUp Backend Server Started!`)
  console.log(`🌐 Server: http://localhost:${PORT}`)
  console.log(`🚑 Health: http://localhost:${PORT}/api/health`)
  console.log(`📋 Plans: http://localhost:${PORT}/api/plans`)
  console.log(`\n📊 Waiting for Atlas connection...`)
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use!`)
    console.log(`💡 Solutions:`)
    console.log(`1. Kill existing process: taskkill /F /PID <PID>`)
    console.log(`2. Use different port: set PORT=5001`)
    console.log(`3. Check running processes: netstat -ano | findstr :${PORT}`)
    process.exit(1)
  } else {
    console.error('❌ Server error:', error)
    process.exit(1)
  }
})