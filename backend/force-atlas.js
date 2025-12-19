import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

console.log('🔧 Force Atlas Connection Test')
console.log('URI:', process.env.MONGODB_URI.replace(/admin123/, '***'))

// Try different connection strings
const connectionStrings = [
  process.env.MONGODB_URI,
  'mongodb+srv://admin:admin123@m0.ecbpcub.mongodb.net/?retryWrites=true&w=majority',
  'mongodb+srv://admin:admin123@m0.ecbpcub.mongodb.net/quicktopup',
  'mongodb+srv://admin:admin123@m0.ecbpcub.mongodb.net/?appName=M0'
]

const testConnection = async (uri, index) => {
  try {
    console.log(`\n🔄 Test ${index + 1}: Trying connection...`)
    
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    })
    
    console.log('✅ SUCCESS! Atlas Connected!')
    console.log('📊 Database:', mongoose.connection.name || 'default')
    console.log('🌐 Host:', mongoose.connection.host)
    console.log('✅ Working URI:', uri.replace(/admin123/, '***'))
    
    // Update .env with working URI
    const envContent = `MONGODB_URI=${uri}
JWT_SECRET=quicktopup-local-secret-key-2024
PORT=5000
NODE_ENV=development`
    
    import('fs').then(fs => fs.writeFileSync('.env', envContent))
    console.log('📝 Updated .env with working connection')
    
    await mongoose.disconnect()
    process.exit(0)
    
  } catch (error) {
    console.log(`❌ Test ${index + 1} failed:`, error.message.substring(0, 100))
    await mongoose.disconnect().catch(() => {})
  }
}

const runTests = async () => {
  for (let i = 0; i < connectionStrings.length; i++) {
    await testConnection(connectionStrings[i], i)
  }
  
  console.log('\n🚨 ALL TESTS FAILED')
  console.log('\n🔧 ATLAS SETUP REQUIRED:')
  console.log('1. Go to https://cloud.mongodb.com/')
  console.log('2. Network Access → Add IP → 0.0.0.0/0')
  console.log('3. Database Access → Verify user "admin" password "admin123"')
  console.log('4. Wait 5 minutes and run: npm run force-atlas')
  
  process.exit(1)
}

runTests()