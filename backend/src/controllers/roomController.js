// src/controllers/roomController.js
// We are not storing "Rooms" in DB strictly for this MVP, 
// we will just validate they exist conceptually.

exports.joinRoom = (req, res) => {
    // Simple logic: Just return success. 
    // In a real app, you'd check if the room is full or password protected.
    const { roomId, username } = req.body;
    
    if(!roomId || !username) {
        return res.status(400).json({ msg: 'Missing fields' });
    }

    res.json({ success: true, roomId, username });
};