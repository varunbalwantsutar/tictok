const express = require('express');
const router = express.Router();
const { getLiveStreams, startLiveStream, getLiveChatHistory } = require('../controllers/liveController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getLiveStreams);
router.post('/', protect, startLiveStream);
router.get('/:id/chat', getLiveChatHistory);

module.exports = router;
