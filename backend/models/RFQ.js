const mongoose = require('mongoose')

const rfqSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  category: {
    type: String,
    enum: ['Electronics', 'Raw Materials', 'Manufacturing Parts', 'Services', 'Other'],
    default: 'Electronics'
  },
  quantity: {
    type: Number,
    default: 1
  },
  budget: {
    type: Number,
    required: true
  },
  lowestBid: {
    type: Number,
    default: null
  },
  currentCloseTime: {
    type: Date,
    required: true
  },
  forcedCloseTime: {
    type: Date,
    default: null
  },
  status: {
    type: String,
    enum: ['Active', 'Closed', 'Force Closed'],
    default: 'Active'
  },
  bids: {
    type: Number,
    default: 0
  },
  suppliers: {
    type: Number,
    default: 0
  },
  triggerWindow: {
    type: Number,
    default: 10
  },
  extensionDuration: {
    type: Number,
    default: 5
  },
  bidsData: [{
    id: mongoose.Schema.Types.ObjectId,
    supplier: String,
    price: Number,
    freight: Number,
    transit: String,
    validity: String,
    rank: String
  }],
  activityLog: [{
    id: mongoose.Schema.Types.ObjectId,
    type: String,
    supplier: String,
    price: Number,
    message: String,
    timestamp: Date
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model('RFQ', rfqSchema)
