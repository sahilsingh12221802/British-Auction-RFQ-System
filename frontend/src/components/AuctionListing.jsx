import { useEffect, useState } from 'react'
import CreateRFQModal from './CreateRFQModal'

function AuctionListing({ onSelectAuction, onCreateRFQ }) {
  const [auctions, setAuctions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    // Fetch auctions from backend
    const fetchAuctions = async () => {
      try {
        setLoading(true)
        
        // Load saved RFQs from localStorage
        const savedRFQs = localStorage.getItem('userCreatedRFQs')
        const userRFQs = savedRFQs ? JSON.parse(savedRFQs) : []

        // Only show user-created RFQs (no mock data)
        setAuctions(userRFQs)
        setError(null)
      } catch (err) {
        setError('Failed to load auctions')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchAuctions()
  }, [])

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800'
      case 'Closed':
        return 'bg-gray-100 text-gray-800'
      case 'Force Closed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-blue-100 text-blue-800'
    }
  }

  const getDynamicStatus = (auction) => {
    const now = new Date()
    const closeTime = new Date(auction.currentCloseTime)
    
    if (now >= closeTime) {
      return 'Closed'
    }
    return auction.status || 'Active'
  }

  const handleCreateRFQ = (newRFQ) => {
    // Add new RFQ to the beginning of the list
    const updatedAuctions = [newRFQ, ...auctions]
    setAuctions(updatedAuctions)
    
    // Save user-created RFQs to localStorage
    const savedRFQs = localStorage.getItem('userCreatedRFQs')
    const userRFQs = savedRFQs ? JSON.parse(savedRFQs) : []
    const allUserRFQs = [newRFQ, ...userRFQs]
    localStorage.setItem('userCreatedRFQs', JSON.stringify(allUserRFQs))
    
    if (onCreateRFQ) {
      onCreateRFQ(newRFQ)
    }
    
    console.log('✅ RFQ created and saved:', newRFQ)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Active Auctions</h2>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          + Create RFQ
        </button>
      </div>

      <CreateRFQModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateRFQ}
        existingRFQs={auctions}
      />

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 border-b border-gray-300">
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">RFQ Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Target Budget</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Lowest Bid</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Close Time</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Bids/Suppliers</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {auctions.map((auction) => {
              const dynamicStatus = getDynamicStatus(auction)
              return (
              <tr key={auction.id} className="border-b border-gray-200 hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{auction.name}</td>
                <td className="px-6 py-4 text-sm text-purple-600 font-semibold">${(auction.budget || auction.lowestBid).toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-green-600 font-medium">${auction.lowestBid?.toLocaleString() || 'N/A'}</td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {new Date(auction.currentCloseTime).toLocaleString()}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(dynamicStatus)}`}>
                    {dynamicStatus}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 font-medium">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{auction.bids}/{auction.suppliers}</span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => onSelectAuction(auction)}
                    className="text-blue-600 hover:text-blue-800 font-semibold hover:underline"
                  >
                    View Details →
                  </button>
                </td>
              </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {auctions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-500">No auctions found</p>
        </div>
      )}
    </div>
  )
}

export default AuctionListing
