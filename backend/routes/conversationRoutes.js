const express = require('express');
const router = express.Router();
const { getConversations, getMessages } = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getConversations);
router.get('/:conversationId/messages', protect, getMessages);

module.exports = router;
