import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

console.log('🔍 Testing Atlas Connection...')
console.log('URI:', process.env.MONGODB_URI.replace(/admin123/, '***'))

const testConnection = async () => {
  try {
    console.log('⏳ Connecting to Atlas...')
    
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    })
    
    console.log('✅ Atlas Connected!')
    console.log('📊 Database:', mongoose.connection.name)
    console.log('🌐 Host:', mongoose.connection.host)
    
    // Test database operations
    const collections = await mongoose.connection.db.listCollections().toArray()
    console.log('📁 Collections:', collections.map(c => c.name))
    
    process.exit(0)
  } catch (error) {
    console.error('❌ Connection Failed:', error.message)
    
    if (error.message.includes('IP')) {
      console.log('\n🔧 IP Whitelist Issue:')
      console.log('1. Go to MongoDB Atlas → Network Access')
      console.log('2. Click "Add IP Address"')
      console.log('3. Select "Allow Access from Anywhere" (0.0.0.0/0)')
      console.log('4. Wait 2-3 minutes for activation')
    }
    
    if (error.message.includes('authentication')) {
      console.log('\n🔧 Authentication Issue:')
      console.log('1. Go to MongoDB Atlas → Database Access')
      console.log('2. Verify user "admin" exists')
      console.log('3. Password should be "admin123"')
      console.log('4. Role: "Atlas admin" or "Read and write to any database"')
    }
    
    process.exit(1)
  }
}

testConnection()