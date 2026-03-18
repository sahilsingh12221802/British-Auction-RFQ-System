# QUICK START GUIDE - British Auction RFQ System

## Start in 30 Seconds

```bash
cd /Users/sahilsingh/Desktop/GoComet2
docker-compose up -d
```

**Then open your browser:**
- Frontend: http://localhost:5173
- Backend Health: http://localhost:3000/api/health

---

## OR Start Locally (No Docker)

**Terminal 1:**
```bash
cd /Users/sahilsingh/Desktop/GoComet2/backend
npm run dev
```

**Terminal 2:**
```bash
cd /Users/sahilsingh/Desktop/GoComet2/frontend
npm run dev
```

Then open http://localhost:5173

---

## Project Files (What We Built)

```
✔ backend/server.js                    - Express + Socket.IO backend
✔ backend/package.json                 - Dependencies (105+ packages)
✔ backend/.env                         - Configuration
✔ backend/Dockerfile                   - Container config
✔ backend/.gitignore                   - Git ignore rules

✔ frontend/src/App.jsx                 - Main app component
✔ frontend/src/main.jsx                - Entry point
✔ frontend/src/index.css               - Tailwind styles
✔ frontend/src/App.css                 - Custom styles
✔ frontend/src/components/AuctionListing.jsx    - Listing page
✔ frontend/src/components/AuctionDetails.jsx    - Details page
✔ frontend/src/components/CreateRFQModal.jsx    - Form page
✔ frontend/package.json                - Dependencies (139+ packages)
✔ frontend/vite.config.js              - Build config
✔ frontend/tailwind.config.js          - Tailwind config
✔ frontend/postcss.config.js           - CSS processing
✔ frontend/index.html                  - HTML template
✔ frontend/Dockerfile                  - Container config
✔ frontend/.gitignore                  - Git ignore rules

✔ docker-compose.yml                   - Multi-container setup
✔ README.md                            - Full documentation
✔ PROJECT_SUMMARY.md                   - Detailed overview
✔ SETUP_COMPLETE.md                    - Implementation summary
✔ .gitignore                           - Root ignore rules
```

---

## What You'll See

### 1. Auction Listing Page (Load http://localhost:5173)
```
┌─────────────────────────────────────────────────────┐
│ British Auction RFQ System      ● Connected         │
├─────────────────────────────────────────────────────┤
│ Active Auctions                       + Create RFQ  │
├──────┬────────────┬──────────┬─────────┬──────────  ┤
│ Name │ Lowest Bid │ Close Time│Forced  │ Status     │
├──────┼────────────┼──────────┼─────────┼──────────  ┤
│ RFQ-│ $5,000     │ Time...  │ ...    │  Active      │
│ ... │            │          │         │             │
└──────┴────────────┴──────────┴─────────┴──────────┘
```

### 2. Click "View Details" → Auction Details Page
```
┌─────────────────────────────────────────────────────┐
│ RFQ-2026-001    Lowest: $5,000    Time: 1h 2m 3s   │
├─────────────────────────────────────────────────────┤
│ Configuration: Trigger 10min | Extend 5min        │
├─────────────────────────────────────────────────────┤
│ Supplier Bids (Sorted by Price)                    │
│ L1 | FastFreight Inc  | $5,000 | Details...       │
│ L2 | Global Logistics | $5,200 | Details...       │
│ L3 | Express Cargo    | $5,500 | Details...       │
├─────────────────────────────────────────────────────┤
│ Activity Log                                        │
│ 🔵 FastFreight Inc submitted bid for $5000         │
│ 🟢 Rank changed (FastFreight became L1)            │
│ 🟠 Auction extended by 5 minutes                   │
└─────────────────────────────────────────────────────┘
```

---

## Key Features

✅ Real-time auction countdown timer  
✅ Supplier bid rankings (L1, L2, L3)  
✅ Complete bid details  
✅ Activity log with timestamps  
✅ Professional UI with Tailwind CSS  
✅ Responsive design (mobile-friendly)  
✅ Live connection status indicator  
✅ Mock data ready to test  

---

## 🔗 Important URLs

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Main application UI |
| **Backend API** | http://localhost:3000 | API endpoints |
| **Health Check** | http://localhost:3000/api/health | Backend status |
| **MongoDB** | localhost:27017 | Database (internal) |

---

## What's Running

When you start `docker-compose up -d`:

1. **MongoDB** (Port 27017)
   - Database for storing RFQs and bids
   - Data persists in volumes

2. **Backend** (Port 3000)
   - Express + Socket.IO server
   - Real-time bidding updates
   - REST API endpoints

3. **Frontend** (Port 5173)
   - React + Vite application
   - Beautiful Tailwind UI
   - Socket.IO client connection

---

## Essential Commands

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f mongodb

# Stop all services
docker-compose down

# Stop and remove volumes (clean slate)
docker-compose down -v

# Restart services
docker-compose restart

# List running containers
docker-compose ps

# Rebuild images if needed
docker-compose build --no-cache

# Access MongoDB shell (if needed)
docker-compose exec mongodb mongosh -u mongouser -p mongopass
```

---

## Local Development Commands

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev         # Start dev server
npm start           # Start production server

# Frontend
cd frontend
npm install         # Install dependencies
npm run dev         # Start dev server with hot reload
npm run build       # Build for production
npm run preview     # Preview production build
```

---

## Test It

1. **Open Frontend**: http://localhost:5173
2. **You should see**: List of 3 RFQs (RFQ-2026-001, 002, 003)
3. **Click**: "View Details" on any auction
4. **You should see**: 
   - Countdown timer updating every second
   - Supplier bids table
   - Activity log
5. **Click**: "← Back to Auctions" to return to list

---

## Browser DevTools Tips

1. **Open DevTools** (F12 or Cmd+Option+I)
2. **Console Tab**: See Socket.IO connection logs
3. **Network Tab**: Watch WebSocket events
4. **Application Tab**: Check local storage and cookies

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 3000 already in use | Kill other processes or change PORT in .env |
| Port 5173 already in use | Vite will automatically use next port |
| Cannot connect to MongoDB | Ensure MongoDB container is running: `docker-compose ps` |
| Dependencies missing | Run `npm install` in both backend and frontend |
| Strange CSS | Clear browser cache or do hard refresh (Cmd+Shift+R) |
| Old data showing | Restart containers: `docker-compose down && docker-compose up -d` |

---


## Technology Used

- **Backend**: Node.js, Express, Socket.IO
- **Frontend**: React 18, Vite, Tailwind CSS
- **Database**: MongoDB 7.0
- **DevOps**: Docker, Docker Compose
- **Real-time**: WebSocket via Socket.IO

---

## Checklist Before Demo

- [ ] Clone/download project
- [ ] Run `docker-compose up -d`
- [ ] Open http://localhost:5173
- [ ] See auction list load
- [ ] Click "View Details"
- [ ] See countdown timer working
- [ ] See all suppliers with bids
- [ ] See activity log
- [ ] Check connection status (green dot)

**If all ✅, you're ready to demo!**

---

## Support

Check these files for more info:
- **README.md** - Comprehensive documentation
- **PROJECT_SUMMARY.md** - Detailed build summary
- **SETUP_COMPLETE.md** - Full implementation details


