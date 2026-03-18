const express = require('express')
const router = express.Router()
const RFQ = require('../models/RFQ')

// GET all RFQs
router.get('/', async (req, res) => {
  try {
    const rfqs = await RFQ.find().sort({ createdAt: -1 })
    res.json({
      success: true,
      data: rfqs,
      message: `Retrieved ${rfqs.length} RFQs`
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch RFQs',
      error: err.message
    })
  }
})

// GET single RFQ by ID
router.get('/:id', async (req, res) => {
  try {
    const rfq = await RFQ.findById(req.params.id)
    if (!rfq) {
      return res.status(404).json({
        success: false,
        message: 'RFQ not found'
      })
    }
    res.json({
      success: true,
      data: rfq
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch RFQ',
      error: err.message
    })
  }
})

// POST - Create new RFQ
router.post('/', async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      quantity,
      budget,
      lowestBid,
      currentCloseTime,
      forcedCloseTime,
      status,
      bids,
      suppliers,
      triggerWindow,
      extensionDuration,
      bidsData,
      activityLog
    } = req.body

    // Validate required fields
    if (!name || !budget || !currentCloseTime) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: name, budget, currentCloseTime'
      })
    }

    // Check for duplicate name
    const existingRFQ = await RFQ.findOne({ name })
    if (existingRFQ) {
      return res.status(409).json({
        success: false,
        message: `RFQ name "${name}" already exists`
      })
    }

    // Create new RFQ
    const newRFQ = new RFQ({
      name,
      description: description || '',
      category: category || 'Electronics',
      quantity: quantity || 1,
      budget,
      lowestBid: lowestBid || budget * 0.85,
      currentCloseTime,
      forcedCloseTime: forcedCloseTime || new Date(new Date(currentCloseTime).getTime() + 300000),
      status: status || 'Active',
      bids: bids || 0,
      suppliers: suppliers || 0,
      triggerWindow: triggerWindow || 10,
      extensionDuration: extensionDuration || 5,
      bidsData: bidsData || [],
      activityLog: activityLog || []
    })

    await newRFQ.save()

    res.status(201).json({
      success: true,
      message: 'RFQ created successfully',
      data: newRFQ
    })
  } catch (err) {
    // Handle duplicate name error
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'RFQ name already exists',
        error: err.message
      })
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create RFQ',
      error: err.message
    })
  }
})

// PUT - Update RFQ
router.put('/:id', async (req, res) => {
  try {
    const updatedRFQ = await RFQ.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    )

    if (!updatedRFQ) {
      return res.status(404).json({
        success: false,
        message: 'RFQ not found'
      })
    }

    res.json({
      success: true,
      message: 'RFQ updated successfully',
      data: updatedRFQ
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to update RFQ',
      error: err.message
    })
  }
})

// DELETE RFQ
router.delete('/:id', async (req, res) => {
  try {
    const deletedRFQ = await RFQ.findByIdAndDelete(req.params.id)

    if (!deletedRFQ) {
      return res.status(404).json({
        success: false,
        message: 'RFQ not found'
      })
    }

    res.json({
      success: true,
      message: 'RFQ deleted successfully',
      data: deletedRFQ
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete RFQ',
      error: err.message
    })
  }
})

// GET RFQ database stats
router.get('/stats/count', async (req, res) => {
  try {
    const total = await RFQ.countDocuments()
    const active = await RFQ.countDocuments({ status: 'Active' })
    const closed = await RFQ.countDocuments({ status: 'Closed' })

    res.json({
      success: true,
      stats: {
        total,
        active,
        closed
      }
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to get stats',
      error: err.message
    })
  }
})

module.exports = router
