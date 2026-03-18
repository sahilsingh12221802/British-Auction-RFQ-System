require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const rfqRoutes = require('./routes/rfq');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

// MongoDB Connection
mongoose.connect(MONGODB_URI)
    .then(() => console.log('✓ MongoDB connected successfully'))
    .catch(err => console.error('✗ MongoDB connection error:', err.message));

// Basic route
app.get('/', (req, res) => {
    res.json({ message: 'British Auction RFQ Backend is running!' });
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Mount RFQ routes
app.use('/api/rfqs', rfqRoutes);

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('✓ User connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('✗ User disconnected:', socket.id);
    });
});

server.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
});
