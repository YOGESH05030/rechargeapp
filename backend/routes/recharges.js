import express from 'express'
import Recharge from '../models/Recharge.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Get all recharges (admin) or user's recharges
router.get('/', authenticate, async (req, res) => {
  try {
    let query = {}
    
    if (req.user.role !== 'admin') {
      query.userEmail = req.user.email
    }
    
    if (req.query.userEmail && req.user.role === 'admin') {
      query.userEmail = req.query.userEmail
    }

    const recharges = await Recharge.find(query).sort({ createdAt: -1 })
    res.json(recharges)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Create recharge
router.post('/', authenticate, async (req, res) => {
  try {
    console.log('\n💳 RECHARGE REQUEST')
    console.log('User:', req.user.email)
    console.log('Request body:', req.body)
    
    const rechargeData = {
      userEmail: req.user.email,
      mobile: req.body.mobile,
      planTitle: req.body.planTitle,
      amount: req.body.amount,
      validity: req.body.validity,
      date: new Date(),
      status: 'success'
    }
    
    console.log('Processed data:', rechargeData)
    
    const recharge = new Recharge(rechargeData)
    await recharge.save()
    
    console.log('✅ Recharge saved:', recharge._id)
    res.status(201).json(recharge)
  } catch (error) {
    console.error('❌ Recharge error:', error)
    res.status(400).json({ message: 'Validation error', error: error.message })
  }
})

// Get recharge statistics (admin only)
router.get('/stats', authenticate, authorize('admin'), async (req, res) => {
  try {
    const totalRecharges = await Recharge.countDocuments()
    const totalAmount = await Recharge.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ])
    
    const recentRecharges = await Recharge.find()
      .sort({ createdAt: -1 })
      .limit(10)
      .select('userEmail mobile amount planTitle createdAt')

    res.json({
      totalRecharges,
      totalAmount: totalAmount[0]?.total || 0,
      recentRecharges
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router