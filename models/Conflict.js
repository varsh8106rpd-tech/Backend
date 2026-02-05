const mongoose = require('mongoose');

const ConflictSchema = new mongoose.Schema({
  recordId: { type: mongoose.Schema.Types.ObjectId, ref: 'Record', required: true },
  attemptedBy: { type: String, required: true },
  attemptedData: { type: Object, required: true },
  timestamp: { type: Date, default: Date.now } // Persists conflict history in DB [cite: 26, 38]
});

module.exports = mongoose.model('Conflict', ConflictSchema);