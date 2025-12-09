// backend/src/controllers/socketController.js
const Message = require('../models/Message');

module.exports = (io) => {
    // 1. Listen for new connections
    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        // --- CHAT LOGIC ---

        // Join Room
        socket.on('join-room', async ({ roomId, username }) => {
            socket.join(roomId);
            console.log(`${username} joined room: ${roomId}`);

            // Fetch history
            try {
                const history = await Message.find({ roomId }).sort({ timestamp: 1 }).limit(50);
                socket.emit('chat-history', history);
            } catch (err) {
                console.error("History error:", err);
            }

            // Notify others
            socket.to(roomId).emit('user-joined', { 
                text: `${username} has joined the chat`,
                userId: socket.id // <--- IMPORTANT for Video Call
            });
        });

        // Send Message
        socket.on('send-message', async (data) => {
            const { roomId, sender, text } = data;

            // Save to DB
            try {
                const newMessage = new Message({ roomId, sender, text });
                await newMessage.save();
                io.to(roomId).emit('receive-message', data);
            } catch (err) {
                console.error("Error saving message:", err);
            }
        });

        // --- VIDEO CALL LOGIC ---

        socket.on('call-user', (data) => {
            io.to(data.userToCall).emit('call-user', { 
                signal: data.signalData, 
                from: data.from, 
                name: data.name 
            });
        });

        socket.on('answer-call', (data) => {
            io.to(data.to).emit('call-accepted', data.signal);
        });

        // Disconnect
        socket.on('disconnect', () => {
            console.log('User disconnected:', socket.id);
            // Optional: Broadcast user left
        });
    });
};