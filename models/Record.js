const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  version: { type: Number, default: 1 } // Critical for Rule 4 conflict detection [cite: 22, 34, 35]
});

module.exports = mongoose.model('Record', RecordSchema);