const express = require('express');
const router = express.Router();
const { getReceivedComments } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/received', protect, getReceivedComments);

module.exports = router;
