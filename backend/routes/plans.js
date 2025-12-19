import express from 'express'
import mongoose from 'mongoose'
import Plan from '../models/Plan.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all plans
router.get('/', async (req, res) => {
  try {
    console.log('📋 GET /api/plans - Fetching all plans...')
    
    // Check Atlas connection
    if (mongoose.connection.readyState !== 1) {
      console.log('❌ Atlas not connected, state:', mongoose.connection.readyState)
      return res.status(503).json({ 
        message: 'MongoDB Atlas connection unavailable',
        error: 'Atlas is connecting or IP not whitelisted',
        solution: 'Check MongoDB Atlas Network Access settings',
        connectionState: mongoose.connection.readyState
      })
    }
    
    const plans = await Plan.find().sort({ amount: 1 }).lean()
    console.log(`✅ Found ${plans.length} plans`)
    
    // Add CORS headers explicitly
    res.header('Access-Control-Allow-Origin', 'http://localhost:5173')
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
    
    res.json(plans)
  } catch (error) {
    console.error('❌ Error fetching plans:', error)
    res.status(500).json({ 
      message: 'Failed to fetch plans', 
      error: error.message,
      details: 'Check database connection and try again'
    })
  }
})

// Create plan (admin only)
router.post('/', authenticate, authorize('admin'), async (req, res) => {
  try {
    const plan = new Plan(req.body)
    await plan.save()
    res.status(201).json(plan)
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message })
  }
})

// Update plan (admin only)
router.put('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' })
    }
    res.json(plan)
  } catch (error) {
    res.status(400).json({ message: 'Validation error', error: error.message })
  }
})

// Delete plan (admin only)
router.delete('/:id', authenticate, authorize('admin'), async (req, res) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id)
    if (!plan) {
      return res.status(404).json({ message: 'Plan not found' })
    }
    res.json({ message: 'Plan deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router