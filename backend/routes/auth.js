import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    console.log('\n🔐 LOGIN ATTEMPT')
    console.log('Email:', email)
    console.log('Password:', password)
    console.log('Request body:', req.body)

    const user = await User.findOne({ email })
    if (!user) {
      console.log('❌ USER NOT FOUND:', email)
      console.log('Available users:')
      const allUsers = await User.find({}, 'email role')
      console.log(allUsers)
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    console.log('✅ USER FOUND:', user.email, 'Role:', user.role)
    console.log('Stored password hash:', user.password)
    
    const isMatch = await user.comparePassword(password)
    console.log('Password match result:', isMatch)
    
    if (!isMatch) {
      console.log('❌ PASSWORD MISMATCH for:', email)
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    console.log('✅ LOGIN SUCCESSFUL:', email)

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    console.error('❌ LOGIN ERROR:', error)
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role = 'user' } = req.body

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' })
    }

    const user = new User({ name, email, password, role })
    await user.save()

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    )

    res.status(201).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router