import mongoose from 'mongoose'
import dotenv from 'dotenv'
import { initializeDatabase } from './utils/database.js'

dotenv.config()

const initDB = async () => {
  try {
    console.log('🔗 Connecting to MongoDB...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')
    
    console.log('🔄 Initializing database...')
    await initializeDatabase()
    
    console.log('🎉 Database initialized successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

initDB()