import { useEffect, useState } from 'react'

function AuctionDetails({ auction }) {
  const [bids, setBids] = useState([])
  const [activityLog, setActivityLog] = useState([])
  const [timeRemaining, setTimeRemaining] = useState('')
  const [status, setStatus] = useState('Active')

  useEffect(() => {
    // Use auction's bids data if available (from created RFQ), otherwise use mock data
    if (auction?.bidsData && auction.bidsData.length > 0) {
      // Map created RFQ bids to display format
      const mappedBids = auction.bidsData.map(bid => ({
        id: bid.id,
        supplierName: bid.supplier,
        price: bid.price,
        freightCharges: bid.freight,
        originCharges: 0,
        destinationCharges: 0,
        transitTime: bid.transit,
        validity: bid.validity,
        timestamp: new Date().toISOString(),
        rank: bid.rank
      }))
      setBids(mappedBids)
    } else {
      // Mock data for non-created RFQs
      const mockBids = [
        {
          id: 1,
          supplierName: 'FastFreight Inc',
          price: 5000,
          freightCharges: 5000,
          originCharges: 0,
          destinationCharges: 0,
          transitTime: '3 days',
          validity: '30 days',
          timestamp: new Date(Date.now() - 600000).toISOString(),
          rank: 'L1'
        },
        {
          id: 2,
          supplierName: 'Global Logistics',
          price: 5200,
          freightCharges: 5200,
          originCharges: 0,
          destinationCharges: 0,
          transitTime: '2 days',
          validity: '30 days',
          timestamp: new Date(Date.now() - 900000).toISOString(),
          rank: 'L2'
        },
        {
          id: 3,
          supplierName: 'Express Cargo',
          price: 5500,
          freightCharges: 5500,
          originCharges: 0,
          destinationCharges: 0,
          transitTime: '4 days',
          validity: '15 days',
          timestamp: new Date(Date.now() - 1200000).toISOString(),
          rank: 'L3'
        }
      ]
      setBids(mockBids)
    }

    // Use auction's activity log if available, otherwise use mock data
    if (auction?.activityLog && auction.activityLog.length > 0) {
      setActivityLog(auction.activityLog)
    } else {
      const mockActivityLog = [
        {
          id: 1,
          type: 'bid_submitted',
          description: 'FastFreight Inc submitted a bid for $5000',
          timestamp: new Date(Date.now() - 1800000).toISOString()
        },
        {
          id: 2,
          type: 'bid_submitted',
          description: 'Global Logistics submitted a bid for $5200',
          timestamp: new Date(Date.now() - 1500000).toISOString()
        },
        {
          id: 3,
          type: 'rank_changed',
          description: 'FastFreight Inc became L1 (lowest bidder)',
          timestamp: new Date(Date.now() - 1200000).toISOString()
        },
        {
          id: 4,
          type: 'time_extended',
          description: 'Auction extended by 5 minutes (Bid received in trigger window)',
          timestamp: new Date(Date.now() - 600000).toISOString()
        }
      ]
      setActivityLog(mockActivityLog)
    }
  }, [auction])

  useEffect(() => {
    const interval = setInterval(() => {
      if (auction) {
        const now = new Date()
        const closeTime = new Date(auction.currentCloseTime)
        const diff = closeTime - now

        if (diff <= 0) {
          setTimeRemaining('Auction Closed ⏹️')
          setStatus('Closed')
        } else {
          setStatus('Active')
          const hours = Math.floor(diff / 3600000)
          const minutes = Math.floor((diff % 3600000) / 60000)
          const seconds = Math.floor((diff % 60000) / 1000)
          setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`)
        }
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [auction])

  if (!auction) {
    return <div>No auction selected</div>
  }

  const getAuctionConfig = () => ({
    triggerWindow: auction.triggerWindow || 10,
    extensionDuration: auction.extensionDuration || 5,
    extensionTrigger: `Bid Received in Last ${auction.triggerWindow || 10} Minutes`
  })

  const config = getAuctionConfig()
  const sortedBids = [...bids].sort((a, b) => a.price - b.price)

  return (
    <div className="space-y-6">
      {/* Auction Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <p className="text-gray-600 text-sm">RFQ Name</p>
            <p className="text-xl font-bold text-gray-900">{auction.name}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Target Budget</p>
            <p className="text-xl font-bold text-purple-600">${(auction.budget || auction.lowestBid).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Lowest Bid</p>
            <p className="text-xl font-bold text-green-600">${bids[0]?.price?.toLocaleString() || 'N/A'}</p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Time Remaining</p>
            <p className={`text-xl font-bold ${
              status === 'Active' ? 'text-blue-600' : 'text-red-600'
            }`}>
              {timeRemaining}
            </p>
          </div>
          <div>
            <p className="text-gray-600 text-sm">Status</p>
            <p className={`text-xl font-bold px-3 py-1 rounded-full text-center ${
              status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {status}
            </p>
          </div>
        </div>
      </div>

      {/* Auction Configuration */}
      <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
        <h3 className="text-lg font-bold text-blue-900 mb-4">Auction Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded border border-blue-200">
            <p className="text-gray-600 text-sm">Trigger Window (X)</p>
            <p className="text-2xl font-bold text-blue-600">{config.triggerWindow} min</p>
          </div>
          <div className="bg-white p-4 rounded border border-blue-200">
            <p className="text-gray-600 text-sm">Extension Duration (Y)</p>
            <p className="text-2xl font-bold text-blue-600">{config.extensionDuration} min</p>
          </div>
          <div className="bg-white p-4 rounded border border-blue-200">
            <p className="text-gray-600 text-sm">Extension Trigger</p>
            <p className="text-sm font-semibold text-blue-600">{config.extensionTrigger}</p>
          </div>
        </div>
      </div>

      {/* Bids & Supplier Rankings */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Supplier Bids (Sorted by Price)</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-300">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Supplier Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Price</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Freight Charges</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Transit Time</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Validity</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Submitted</th>
              </tr>
            </thead>
            <tbody>
              {sortedBids.map((bid, index) => (
                <tr key={bid.id} className={`border-b border-gray-200 ${
                  bid.rank === 'L1' ? 'bg-green-50' : 'hover:bg-gray-50'
                }`}>
                  <td className="px-4 py-3 text-sm font-bold text-gray-900">
                    <span className={`px-2 py-1 rounded text-white font-bold ${
                      bid.rank === 'L1' ? 'bg-green-600' : 
                      bid.rank === 'L2' ? 'bg-blue-600' : 
                      'bg-gray-400'
                    }`}>
                      {bid.rank}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">{bid.supplierName}</td>
                  <td className="px-4 py-3 text-sm font-bold text-gray-900">${bid.price.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">${bid.freightCharges.toLocaleString()}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{bid.transitTime}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">{bid.validity}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {new Date(bid.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Log</h3>
        <div className="space-y-3">
          {activityLog.map((log) => (
            <div key={log.id} className="flex items-start gap-4 pb-3 border-b border-gray-200 last:border-0">
              <div className={`mt-1 px-2 py-1 rounded text-xs font-bold text-white ${
                log.type === 'bid_submitted' ? 'bg-blue-600' :
                log.type === 'rank_changed' ? 'bg-green-600' :
                'bg-orange-600'
              }`}>
                {log.type === 'bid_submitted' ? '🔵 BID' :
                 log.type === 'rank_changed' ? '🟢 RANK' :
                 '🟠 EXT'}
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-900 font-medium">{log.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(log.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AuctionDetails
