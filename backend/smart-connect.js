import mongoose from 'mongoose'
import dotenv from 'dotenv'
import fs from 'fs'

// Try Atlas first, then local
const connectSmart = async () => {
  console.log('🔄 Smart connection: Trying MongoDB Atlas first...')
  
  // Try Atlas
  try {
    dotenv.config({ path: '.env.atlas' })
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 45000
    })
    console.log('✅ Connected to MongoDB Atlas successfully!')
    
    // Copy atlas config to main .env
    fs.copyFileSync('.env.atlas', '.env')
    console.log('📝 Updated .env to use Atlas')
    return 'atlas'
  } catch (atlasError) {
    console.log('⚠️ Atlas connection failed:', atlasError.message)
    console.log('🔄 Trying local MongoDB...')
    
    // Disconnect from failed Atlas attempt
    await mongoose.disconnect()
    
    try {
      dotenv.config({ path: '.env.local' })
      await mongoose.connect(process.env.MONGODB_URI, {
        serverSelectionTimeoutMS: 5000
      })
      console.log('✅ Connected to local MongoDB successfully!')
      
      // Copy local config to main .env
      fs.copyFileSync('.env.local', '.env')
      console.log('📝 Updated .env to use local MongoDB')
      return 'local'
    } catch (localError) {
      console.error('❌ Both Atlas and local MongoDB failed!')
      console.error('Atlas error:', atlasError.message)
      console.error('Local error:', localError.message)
      console.log('\n💡 Solutions:')
      console.log('1. For Atlas: Check IP whitelist and internet connection')
      console.log('2. For Local: Install and start MongoDB locally')
      process.exit(1)
    }
  }
}

connectSmart().then(type => {
  console.log(`🎉 Using ${type} MongoDB connection`)
  process.exit(0)
})