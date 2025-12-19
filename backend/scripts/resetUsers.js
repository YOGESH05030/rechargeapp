import mongoose from 'mongoose'
import dotenv from 'dotenv'
import User from '../models/User.js'
import Plan from '../models/Plan.js'
import { defaultUsers, defaultPlans } from '../utils/database.js'

dotenv.config()

const resetDatabase = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    console.log('🗑️ Clearing existing users and plans...')
    await User.deleteMany({})
    await Plan.deleteMany({})
    console.log('✅ Cleared existing data')

    // Create default users
    console.log('👥 Creating default users...')
    for (const userData of defaultUsers) {
      const user = new User(userData)
      await user.save()
      console.log(`✅ Created user: ${userData.email}`)
    }

    // Create default plans
    console.log('📋 Creating default plans...')
    await Plan.insertMany(defaultPlans)
    console.log('✅ Created default plans')

    console.log('\n🎉 Database reset completed successfully!')
    console.log('\n📝 Login Credentials:')
    console.log('Admin: admin@quicktopup.com / admin123')
    console.log('User1: user1@topup.com / user123')
    console.log('User2: user2@topup.com / user123')
    console.log('User3: user3@topup.com / user123')

    process.exit(0)
  } catch (error) {
    console.error('❌ Error resetting database:', error)
    process.exit(1)
  }
}

resetDatabase()