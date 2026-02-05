const express = require('express');
const router = express.Router();
const { updateRecord, getConflictHistory } = require('../controllers/recordController');
const { verifyToken, authorizeRole } = require('../middleware/authMiddleware');

// Users and Admins can update [cite: 10]
router.put('/:id', verifyToken, updateRecord);

// Only Admins can view conflict history 
router.get('/conflicts', verifyToken, authorizeRole('ADMIN'), getConflictHistory);

module.exports = router;