const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true //No two users can have the same username
    },
    roomID: {
        type: String,
        default: null //Track the room the user is in
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);