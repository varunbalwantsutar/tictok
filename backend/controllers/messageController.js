const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const mongoose = require('mongoose');

// @desc Get all conversations for current user
// @route GET /api/v1/conversations
const getConversations = async (req, res) => {
    try {
        // Explicitly cast to ObjectId
        const userId = new mongoose.Types.ObjectId(req.user.id);

        // Handle potential type mismatches in legacy data
        const conversations = await Conversation.find({
            participants: { $in: [userId, req.user.id] }
        }).populate('participants', 'username name avatar').sort({ lastMessageAt: -1 });

        res.status(200).json(conversations);
    } catch (error) {
        console.error("Error getConversations:", error);
        res.status(500).json({ message: error.message });
    }
};

// @desc Get messages for a specific conversation
// @route GET /api/v1/conversations/:conversationId/messages
const getMessages = async (req, res) => {
    try {
        const conversationId = new mongoose.Types.ObjectId(req.params.conversationId);
        const messages = await Message.find({
            conversationId: conversationId
        }).populate('sender', 'username name avatar').sort({ createdAt: 1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const { getIO } = require('../socket');

// ... (keep start of file)

// @desc Send a message (Start new convo or reply)
// @route POST /api/v1/messages
const sendMessage = async (req, res) => {
    const { recipientId, text, conversationId } = req.body;
    const senderId = req.user.id; // From auth middleware

    try {
        let convo;

        if (conversationId) {
            convo = await Conversation.findById(conversationId);
        } else if (recipientId) {
            // Find existing conversation between these two
            convo = await Conversation.findOne({
                participants: { $all: [senderId, recipientId] }
            });

            if (!convo) {
                convo = await Conversation.create({
                    participants: [senderId, recipientId],
                    lastMessage: text,
                    lastMessageAt: Date.now()
                });
            }
        }

        if (!convo) return res.status(400).json({ message: "Invalid request" });

        const messageData = await Message.create({
            conversationId: convo._id,
            sender: senderId,
            text
        });

        // Populate sender for the socket event
        const message = await messageData.populate('sender', 'username name avatar');

        // Update conversation
        convo.lastMessage = text;
        convo.lastMessageAt = Date.now();
        await convo.save();

        // Socket.IO Broadcast
        try {
            const io = getIO();
            // Find the other participant to notify
            const otherParticipantId = convo.participants.find(p => p.toString() !== senderId);

            if (otherParticipantId) {
                io.to(`user:${otherParticipantId}`).emit('message:new', message);
            }
        } catch (socketError) {
            console.error("Socket emit failed", socketError);
        }

        // Return both message and conversation ID if it was new
        res.status(201).json({
            ...message.toObject(),
            conversationId: convo._id // Vital for the frontend to update 'temp' state to real ID
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getConversations, getMessages, sendMessage };
