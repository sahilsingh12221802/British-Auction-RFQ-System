import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import './App.css'
import AuctionDetails from './components/AuctionDetails'
import AuctionListing from './components/AuctionListing'

function App() {
  const [currentPage, setCurrentPage] = useState('listing')
  const [selectedAuction, setSelectedAuction] = useState(null)
  const [connected, setConnected] = useState(false)
  const [auctions, setAuctions] = useState([])

  useEffect(() => {
    const socket = io('http://localhost:3000', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    })

    socket.on('connect', () => {
      console.log('Connected to server')
      setConnected(true)
    })

    socket.on('disconnect', () => {
      console.log('Disconnected from server')
      setConnected(false)
    })

    return () => socket.disconnect()
  }, [])

  const handleSelectAuction = (auction) => {
    setSelectedAuction(auction)
    setCurrentPage('details')
  }

  const handleBackToListing = () => {
    setCurrentPage('listing')
    setSelectedAuction(null)
  }

  const handleCreateRFQ = (newRFQ) => {
    // Optionally send to backend via Socket.IO or API
    console.log('New RFQ created:', newRFQ)
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold">🏆 British Auction RFQ System</h1>
          <div className="flex items-center gap-3">
            <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
              connected ? 'bg-green-500' : 'bg-red-500'
            }`}>
              {connected ? '● Connected' : '● Disconnected'}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-gray-100 border-b border-gray-300">
        <div className="container mx-auto px-4 py-3">
          {currentPage === 'details' && (
            <button
              onClick={handleBackToListing}
              className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
            >
              ← Back to Auctions
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="content-wrapper container mx-auto px-4 py-8">
        {currentPage === 'listing' ? (
          <AuctionListing onSelectAuction={handleSelectAuction} onCreateRFQ={handleCreateRFQ} />
        ) : (
          <AuctionDetails auction={selectedAuction} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 mt-auto">
        <div className="container mx-auto px-4 py-6 text-center">
          <p>&copy; 2026 British Auction RFQ System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
