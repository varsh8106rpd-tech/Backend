const Record = require('../models/Record');
const Conflict = require('../models/Conflict');

exports.updateRecord = async (req, res) => {
  const { id } = req.params;
  const { title, content, version } = req.body;

  try {
    const record = await Record.findById(id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    // CRITICAL: Check if the version matches [cite: 22, 35]
    if (record.version !== version) {
      // Store conflict details in database [cite: 26, 38]
      await Conflict.create({
        recordId: id,
        attemptedBy: req.user.id,
        attemptedData: { title, content }
      });

      return res.status(409).json({ 
        message: "Update rejected due to conflict. Please retry.",
        currentRecord: record 
      });
    }

    // Apply update and increment version [cite: 22]
    record.title = title;
    record.content = content;
    record.version += 1;
    await record.save();

    res.json({ message: "Update successful", record });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getConflictHistory = async (req, res) => {
  const conflicts = await Conflict.find().populate('recordId');
  res.json(conflicts);
};