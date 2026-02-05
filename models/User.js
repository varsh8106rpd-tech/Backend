const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['USER', 'ADMIN'], default: 'USER', required: true } // Handles mandatory roles [cite: 9, 10, 11]
});

module.exports = mongoose.model('User', UserSchema);