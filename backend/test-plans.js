import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Plan from './models/Plan.js'

dotenv.config()

const testPlans = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Check plans count
    const planCount = await Plan.countDocuments()
    console.log('📊 Total plans in database:', planCount)

    // Get all plans
    const plans = await Plan.find().sort({ amount: 1 })
    console.log('📋 Plans found:')
    plans.forEach((plan, index) => {
      console.log(`${index + 1}. ${plan.title} - ₹${plan.amount} (${plan.validity})`)
    })

    if (plans.length === 0) {
      console.log('⚠️ No plans found! Database might need initialization.')
    }

    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

testPlans()