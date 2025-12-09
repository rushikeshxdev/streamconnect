// server.js
require('dotenv').config();
const express = require('express');
const http = require('http'); // Native Node.js HTTP module
const { Server } = require('socket.io'); // Socket.io Server
const cors = require('cors');
const connectDB = require('./src/config/db');
const roomRoutes = require('./src/routes/roomRoutes');
const socketController = require('./src/controllers/socketController');

// 1. Initialize App & DB
const app = express();
connectDB();

// 2. Middleware
app.use(cors()); // Allow requests from React
app.use(express.json()); // Parse JSON bodies

// 3. Create HTTP Server
// We need this because Socket.io attaches to the raw HTTP server, not the Express app
const server = http.createServer(app);

// 4. Initialize Socket.io
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173", // URL of your React Frontend (Vite default)
        methods: ["GET", "POST"]
    }
});

// 5. Connect Socket Logic
socketController(io);

// 6. API Routes
app.use('/api/rooms', roomRoutes);

// 7. Base Route
app.get('/', (req, res) => {
    res.send('StreamConnect API is running...');
});

// 8. Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});