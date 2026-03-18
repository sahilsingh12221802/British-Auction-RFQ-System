import { useState } from 'react'

function CreateRFQModal({ isOpen, onClose, onCreate, existingRFQs = [] }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'Electronics',
    quantity: 1,
    budget: '',
    closeTime: '',
    triggerWindow: 10,
    extensionDuration: 5
  })
  const [nameError, setNameError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'triggerWindow' || name === 'extensionDuration' ? parseInt(value) : value
    }))

    // Check for duplicate name when name field changes
    if (name === 'name') {
      if (value.trim()) {
        const isDuplicate = existingRFQs.some(
          rfq => rfq.name.toLowerCase() === value.trim().toLowerCase()
        )
        if (isDuplicate) {
          setNameError(`❌ RFQ name "${value}" already exists. Please use a different name.`)
        } else {
          setNameError('')
        }
      } else {
        setNameError('')
      }
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Check for duplicate
    if (nameError) {
      alert('Cannot create RFQ: ' + nameError)
      return
    }

    // Validate required fields
    if (!formData.name.trim() || !formData.budget.trim()) {
      alert('Please fill in all required fields')
      return
    }

    // Check if name is duplicate before submission
    const isDuplicate = existingRFQs.some(
      rfq => rfq.name.toLowerCase() === formData.name.trim().toLowerCase()
    )
    if (isDuplicate) {
      alert(`RFQ name "${formData.name}" already exists. Please use a different name.`)
      return
    }

    // Validate close time
    if (!formData.closeTime || formData.closeTime < 1 || formData.closeTime > 10080) {
      alert('Close time must be between 1 and 10080 minutes (1 week max)')
      return
    }

    // Create mock bids for the new RFQ
    const mockBids = [
      {
        id: Date.now() + 1,
        supplier: 'TechSupply Co.',
        price: parseFloat(formData.budget) * 0.85,
        freight: 500,
        transit: '5 days',
        validity: '30 days',
        rank: 'L1'
      },
      {
        id: Date.now() + 2,
        supplier: 'Global Materials Ltd',
        price: parseFloat(formData.budget) * 0.92,
        freight: 750,
        transit: '7 days',
        validity: '25 days',
        rank: 'L2'
      },
      {
        id: Date.now() + 3,
        supplier: 'Premium Exports Inc',
        price: parseFloat(formData.budget),
        freight: 300,
        transit: '3 days',
        validity: '45 days',
        rank: 'L3'
      }
    ]

    // Create mock activity log
    const mockActivityLog = [
      {
        id: Date.now() + 10,
        type: 'bid',
        supplier: 'TechSupply Co.',
        price: parseFloat(formData.budget) * 0.85,
        timestamp: new Date().toISOString()
      },
      {
        id: Date.now() + 11,
        type: 'rank',
        message: 'L1 rank assigned',
        timestamp: new Date().toISOString()
      }
    ]

    // Create new RFQ object with target budget and bids data
    const newRFQ = {
      id: Date.now(),
      name: formData.name.trim(),
      description: formData.description.trim(),
      category: formData.category,
      quantity: parseInt(formData.quantity),
      budget: parseFloat(formData.budget),
      lowestBid: parseFloat(formData.budget) * 0.85,
      currentCloseTime: new Date(Date.now() + (parseInt(formData.closeTime) * 60000)).toISOString(),
      forcedCloseTime: new Date(Date.now() + ((parseInt(formData.closeTime) + 300) * 60000)).toISOString(),
      status: 'Active',
      bids: mockBids.length,
      suppliers: mockBids.length,
      bidsData: mockBids,
      activityLog: mockActivityLog,
      triggerWindow: formData.triggerWindow,
      extensionDuration: formData.extensionDuration,
      createdAt: new Date().toISOString()
    }

    onCreate(newRFQ)
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      category: 'Electronics',
      quantity: 1,
      budget: '',
      closeTime: '',
      triggerWindow: 10,
      extensionDuration: 5
    })
    setNameError('')
    
    onClose()
  }

  if (!isOpen) return null

  const isSubmitDisabled = !formData.name.trim() || !formData.budget.trim() || nameError !== ''

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] flex flex-col">
        <div className="bg-blue-600 text-white px-6 py-3 rounded-t-lg flex justify-between items-center flex-shrink-0">
          <h2 className="text-lg font-bold">Create New RFQ</h2>
          <button
            onClick={onClose}
            className="text-2xl font-bold hover:text-gray-200 transition"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              RFQ Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., RFQ-2026-004"
              className={`w-full px-2 py-1.5 text-sm border rounded-lg focus:ring-2 focus:border-transparent transition ${
                nameError ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
              }`}
            />
            {nameError && (
              <p className="text-red-600 text-xs mt-1 font-semibold">
                {nameError}
              </p>
            )}
            <p className="text-xs text-gray-500 mt-0.5">Must be unique</p>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter RFQ description"
              rows="2"
              className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option>Electronics</option>
                <option>Raw Materials</option>
                <option>Manufacturing Parts</option>
                <option>Services</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Budget $ *
              </label>
              <input
                type="number"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                placeholder="0"
                min="0"
                step="0.01"
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Close Time (min) *
              </label>
              <input
                type="number"
                name="closeTime"
                value={formData.closeTime}
                onChange={handleChange}
                placeholder="e.g., 60"
                min="1"
                max="10080"
                className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
          </div>

          <p className="text-xs text-gray-500">Max 10080 minutes (1 week)</p>

          <div className="bg-purple-50 border border-purple-200 p-3 rounded-lg">
            <p className="text-xs font-semibold text-purple-900 mb-2">⚙️ Extension Settings</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Trigger Window (min)
                </label>
                <input
                  type="number"
                  name="triggerWindow"
                  value={formData.triggerWindow}
                  onChange={handleChange}
                  min="1"
                  max="60"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <p className="text-xs text-gray-500 mt-0.5">Bid within X min = extend</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Extension (min)
                </label>
                <input
                  type="number"
                  name="extensionDuration"
                  value={formData.extensionDuration}
                  onChange={handleChange}
                  min="1"
                  max="60"
                  className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
                <p className="text-xs text-gray-500 mt-0.5">Extend by Y min</p>
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-3 flex-shrink-0 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-3 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-semibold text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitDisabled}
              className={`flex-1 px-3 py-2 rounded-lg transition font-semibold text-sm ${
                isSubmitDisabled
                  ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isSubmitDisabled ? 'Fix Errors' : 'Create RFQ'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateRFQModal
