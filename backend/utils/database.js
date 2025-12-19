import User from '../models/User.js'
import Plan from '../models/Plan.js'

// Default plans data
export const defaultPlans = [
  { title: "Basic Talk Time", amount: 10, validity: "7 days", description: "Basic talk time for emergency calls" },
  { title: "Quick Chat", amount: 25, validity: "15 days", description: "Perfect for quick conversations" },
  { title: "Daily Essential", amount: 50, validity: "30 days", description: "Essential daily communication needs" },
  { title: "Weekly Wonder", amount: 75, validity: "7 days", description: "High-speed data for a week" },
  { title: "Monthly Basic", amount: 100, validity: "30 days", description: "Basic monthly plan with calls and data" },
  { title: "Student Special", amount: 149, validity: "28 days", description: "Special discount for students" },
  { title: "Data Booster", amount: 199, validity: "30 days", description: "2GB high-speed data" },
  { title: "Talk More", amount: 249, validity: "30 days", description: "Unlimited local calls" },
  { title: "Smart Connect", amount: 299, validity: "30 days", description: "4GB data + unlimited calls" },
  { title: "Family Pack", amount: 399, validity: "30 days", description: "Perfect for family usage" },
  { title: "Business Pro", amount: 499, validity: "30 days", description: "Professional business plan" },
  { title: "Data Unlimited", amount: 599, validity: "30 days", description: "Unlimited high-speed data" },
  { title: "Premium Plus", amount: 699, validity: "45 days", description: "Premium features with extended validity" },
  { title: "Super Saver", amount: 799, validity: "60 days", description: "Long validity with great benefits" },
  { title: "Ultimate Freedom", amount: 999, validity: "84 days", description: "Ultimate freedom with all benefits" },
  { title: "Yearly Basic", amount: 1499, validity: "365 days", description: "Basic yearly plan" },
  { title: "Yearly Premium", amount: 2999, validity: "365 days", description: "Premium yearly plan with unlimited benefits" },
  { title: "International Roaming", amount: 1999, validity: "30 days", description: "International roaming pack" },
  { title: "Gaming Special", amount: 399, validity: "30 days", description: "Low latency for gaming" },
  { title: "Video Streaming", amount: 449, validity: "30 days", description: "Optimized for video streaming" }
]

// Default users
export const defaultUsers = [
  { name: "Admin User", email: "admin@quicktopup.com", password: "admin123", role: "admin" },
  { name: "Test User 1", email: "user1@topup.com", password: "user123", role: "user" },
  { name: "Test User 2", email: "user2@topup.com", password: "user123", role: "user" },
  { name: "Test User 3", email: "user3@topup.com", password: "user123", role: "user" }
]

// Initialize database with default data
export const initializeDatabase = async () => {
  try {
    console.log('🔄 Initializing database...')
    
    const userCount = await User.countDocuments()
    console.log('📊 Current user count:', userCount)
    
    if (userCount === 0) {
      console.log('👥 Creating default users...')
      for (const userData of defaultUsers) {
        const user = new User(userData)
        await user.save()
        console.log('✅ Created user:', userData.email)
      }
    } else {
      console.log('👥 Users already exist in database')
      const users = await User.find({}, 'email role')
      console.log('📝 Existing users:', users.map(u => `${u.email} (${u.role})`).join(', '))
    }

    const planCount = await Plan.countDocuments()
    console.log('📊 Current plan count:', planCount)
    
    if (planCount === 0) {
      console.log('📋 Creating default plans...')
      await Plan.insertMany(defaultPlans)
      console.log('✅ Default plans created:', defaultPlans.length)
    } else {
      console.log('📋 Plans already exist in database')
    }
    
    console.log('✅ Database initialization completed')
  } catch (error) {
    console.error('❌ Error initializing database:', error)
    console.log('💡 Try running: npm run reset-users')
  }
}