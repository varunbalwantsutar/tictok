const LiveStream = require('../models/LiveStream');
const LiveMessage = require('../models/LiveMessage');

// @desc Get all active live streams
// @route GET /api/v1/live
const getLiveStreams = async (req, res) => {
    try {
        const streams = await LiveStream.find({ status: 'live' })
            .populate('user', 'username name avatar')
            .sort({ viewers: -1 });
        res.json(streams);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Start a live stream (Mock)
// @route POST /api/v1/live
// @access Private
const startLiveStream = async (req, res) => {
    try {
        const stream = await LiveStream.create({
            user: req.user.id,
            title: req.body.title || `${req.user.name}'s Live`,
            viewers: Math.floor(Math.random() * 1000) + 50 // Mock initial viewers
        });
        res.status(201).json(stream);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get chat history for a stream
// @route GET /api/v1/live/:id/chat
const getLiveChatHistory = async (req, res) => {
    try {
        const { id } = req.params;
        const messages = await LiveMessage.find({ liveStream: id })
            .sort({ createdAt: -1 })
            .limit(50)
            .populate('user', 'username name avatar');

        res.json(messages.reverse());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getLiveStreams, startLiveStream, getLiveChatHistory };
