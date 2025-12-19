import mongoose from 'mongoose'

const rechargeSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true
  },
  mobile: {
    type: String,
    required: true,
    match: /^[6-9]\d{9}$/
  },
  planTitle: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  validity: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['success', 'pending', 'failed'],
    default: 'success'
  }
}, {
  timestamps: true
})

export default mongoose.model('Recharge', rechargeSchema)