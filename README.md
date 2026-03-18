# British Auction RFQ System

A modern, full-stack implementation of a Request for Quotation (RFQ) system with British Auction-style bidding.

## Project Overview

This system enables transparent and fair supplier competition through:
- **Open Bidding**: Suppliers submit bids openly and can continuously lower prices
- **Automatic Extensions**: Auction extends if bidding activity happens near the close time
- **Forced Close**: A configured maximum time limit prevents indefinite extensions
- **Real-time Updates**: Socket.IO provides live bid updates and auction status

## Project Structure

```
Project/
├── backend/              # Node.js Express Backend
│   ├── server.js         # Main server file
│   ├── package.json      # Backend dependencies
│   ├── .env              # Environment variables
│   └── Dockerfile        # Backend container configuration
│
├── frontend/             # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuctionListing.jsx    # List all auctions
│   │   │   └── AuctionDetails.jsx    # Auction details page
|   |   |   |__ CreateRFQModal.jsx    # Auction Form
│   │   ├── App.jsx       # Main application component
│   │   ├── main.jsx      # React entry point
│   │   └── index.css     # Tailwind CSS styles
│   ├── package.json      # Frontend dependencies
│   ├── vite.config.js    # Vite configuration
│   ├── tailwind.config.js # Tailwind configuration
│   └── Dockerfile        # Frontend container configuration
│
├── docker-compose.yml    # Multi-container orchestration
└── README.md             # This file
```

## Tech Stack

**Backend:**
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.IO** - Real-time communication
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

**Frontend:**
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Socket.IO Client** - Real-time updates

**DevOps:**
- **Docker** - Containerization
- **Docker Compose** - Container orchestration

## Quick Start

### Prerequisites
- Node.js 18+ (for local development)
- Docker & Docker Compose (for containerized setup)
- MongoDB (for local development without Docker)

### Option 1: Using Docker (Recommended)

```bash
# Clone the repository
cd /Users/sahilsingh/Desktop/GoComet2

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Access the application
# Frontend: http://localhost:5173
# Backend: http://localhost:3000
# MongoDB: localhost:27017
```

### Option 2: Local Development

#### Backend Setup
```bash
cd backend
npm install
npm run dev
# Backend runs on http://localhost:3000
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

#### MongoDB Setup (Local)
Make sure MongoDB is running locally on port 27017:
```bash
# On macOS with Homebrew
brew services start mongodb-community

# Or using Docker
docker run -d -p 27017:27017 -e MONGO_INITDB_ROOT_USERNAME=mongouser -e MONGO_INITDB_ROOT_PASSWORD=mongopass mongo:7.0
```

## Key Features

### Auction Listing Page
- Display all RFQs with current lowest bid
- Show current close time and forced close time
- Display auction status (Active/Closed/Force Closed)
- Quick view of bids and suppliers count
- One-click access to auction details

### Auction Details Page
- **Real-time Countdown**: Time remaining until auction closes
- **Supplier Rankings**: L1 (Lowest), L2, L3, etc.
- **Bid Details**: Price, charges, transit time, quote validity
- **Activity Log**: Track all bid submissions, rank changes, and extensions
- **Auction Configuration**: Trigger window, extension duration, and trigger type

### Real-time Updates
- Live bid submissions
- Instant supplier ranking changes
- Automatic auction time extensions
- Activity log updates

## Configuration

### Backend Environment Variables (`.env`)

```env
PORT=3000
MONGODB_URI=mongodb://mongouser:mongopass@mongodb:27017/british_auction_rfq
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### Auction Configuration Options

**Trigger Window (X Minutes)**
- Time window before auction close to monitor activity
- Example: 10 minutes before close

**Extension Duration (Y Minutes)**
- Time added when trigger condition occurs
- Example: 5 minutes extension

**Extension Triggers**
- Bid Received in Last X Minutes
- Any Supplier Rank Change in Last X Minutes
- Lowest Bidder (L1) Rank Change in Last X Minutes

## API Endpoints

### Health Check
```
GET /api/health
```

### WebSocket Events
- `connection` - Client connects
- `disconnect` - Client disconnects
- `bid_submitted` - New bid received (real-time)
- `auction_extended` - Auction time extended
- `ranking_changed` - Supplier ranking updated

## Database Models

### RFQ (Request for Quotation)
- RFQ Name / Reference ID
- Bid Start Date & Time
- Bid Close Date & Time
- Forced Bid Close Date & Time
- Pickup / Service Date
- Auction Configuration (Trigger Window, Extension Duration)

### Bid
- Supplier Name
- Bid Price
- Freight Charges
- Origin Charges
- Destination Charges
- Transit Time
- Quote Validity
- Submission Timestamp

### Activity Log
- Event Type (bid_submitted, rank_changed, time_extended)
- Description
- Timestamp

## Testing the Application

1. **Start the application** using Docker Compose
2. **Open the browser** to http://localhost:5173
3. **View Auctions**: See the list of active RFQs
4. **Click on an auction**: View detailed bidding information
5. **Monitor activity**: Watch real-time bid updates and extensions

## Mock Data

The application includes mock data for demonstration:
- 3 sample RFQs with various statuses
- Sample supplier bids ranked by price
- Activity log showing bid history and extensions
- Real-time countdown timer

## Docker Commands

```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Remove volumes (data cleanup)
docker-compose down -v

# Rebuild images
docker-compose up --build
```

## Validation Rules

1. Forced Bid Close Time must be greater than Bid Close Time
2. Auction extensions must never exceed Forced Bid Close Time
3. Only the lowest bidder (L1) rank change can trigger extensions (based on configuration)
4. Trigger window must be less than the total auction duration

## Development Notes

- Mock data is used in the current implementation
- Backend API endpoints need to be implemented
- MongoDB schema needs to be created with Mongoose models
- Socket.IO event handlers need to be implemented for real-time features
- Unit tests and integration tests should be added

## Security Considerations

- CORS is enabled for frontend-backend communication
- Environment variables are used for sensitive data
- MongoDB authentication should be configured in production
- API rate limiting should be implemented
- Input validation needs to be added

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Socket.IO Documentation](https://socket.io/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Docker Documentation](https://docs.docker.com/)


## Contributing

Contributions are welcome! Please ensure code follows the project's structure and conventions.

---
Generated: March 18, 2026
Status: Ready for Development ✨
