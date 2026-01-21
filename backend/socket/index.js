const jwt = require('jsonwebtoken');
const User = require('../models/User');
const LiveMessage = require('../models/LiveMessage');
const LiveStream = require('../models/LiveStream');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

let io;

const initSocket = (server) => {
    io = require('socket.io')(server, {
        cors: {
            origin: "*", // Adjust for production
            methods: ["GET", "POST"]
        }
    });

    // Middleware for Auth
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token || socket.handshake.headers.authorization;

            if (!token) {
                return next(new Error('Authentication error: No token provided'));
            }

            // Remove Bearer if present
            const tokenString = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;

            const decoded = jwt.verify(tokenString, process.env.JWT_SECRET);

            // Attach user to socket
            socket.user = decoded;
            socket.userId = decoded.id; // Consistent with payload

            next();
        } catch (error) {
            console.error("Socket Auth Error:", error.message);
            next(new Error('Authentication error'));
        }
    });

    // Track online users globally (Simplistic approach)
    const onlineUsers = new Set();

    io.on('connection', (socket) => {
        console.log(`Socket connected: ${socket.id} (User: ${socket.userId})`);

        // Join User Room for Notifications
        if (socket.userId) {
            socket.join(`user:${socket.userId}`);
            console.log(`Socket ${socket.id} joined room user:${socket.userId}`);

            // Mark online
            onlineUsers.add(socket.userId);
            // Broadcast online status to everyone (or use friend logic in prod)
            io.emit('user:online', { userId: socket.userId });
        }

        // --- Feed Events ---
        socket.on('feed:join', (data) => {
            // Join generic feed room or specific category rooms
            socket.join('feed_global');
        });

        // --- Online Status Request ---
        // Client asks for current online users when they connect/open app
        socket.on('user:get_online', () => {
            socket.emit('user:online_list', Array.from(onlineUsers));
        });

        // --- Chat Typing Events ---
        socket.on('message:typing', (data) => {
            // data: { recipientId, conversationId }
            if (data.recipientId) {
                io.to(`user:${data.recipientId}`).emit('message:typing', {
                    userId: socket.userId,
                    conversationId: data.conversationId
                });
            }
        });

        socket.on('message:stop_typing', (data) => {
            if (data.recipientId) {
                io.to(`user:${data.recipientId}`).emit('message:stop_typing', {
                    userId: socket.userId,
                    conversationId: data.conversationId
                });
            }
        });

        // --- Video Events (Likes, Views) ---
        socket.on('video:join_room', (videoId) => {
            socket.join(`video:${videoId}`);
        });

        socket.on('video:leave_room', (videoId) => {
            socket.leave(`video:${videoId}`);
        });

        socket.on('video:like', async (data) => {
            // Data: { videoId, type: 'like'|'unlike' }
            // In a real app, update DB here or assume API called first.
            // For real-time "optimistic" updates, we broadcast immediately.
            // We should ideally validate with DB, but for speed:
            socket.to(`video:${data.videoId}`).emit('video:update_metrics', {
                videoId: data.videoId,
                type: 'like_update',
                action: data.type
            });

            // Notify Creator
            if (data.creatorId && data.creatorId !== socket.userId) {
                io.to(`user:${data.creatorId}`).emit('notification:new', {
                    type: 'like',
                    message: `User ${socket.user.name || 'someone'} liked your video`,
                    videoId: data.videoId,
                    fromUser: socket.userId
                });
            }
        });

        socket.on('video:view', (data) => {
            // data: { videoId, duration }
            // Logic to debounce and save to DB (Redis queue)
            // For now, simple log
            // console.log(`User ${socket.userId} viewed video ${data.videoId} for ${data.duration}s`);
        });


        // --- Comment Events ---
        socket.on('comment:add', (data) => {
            // data: { videoId, text, ... }
            // Broadcast to video room
            io.to(`video:${data.videoId}`).emit('comment:new', {
                ...data,
                user: {
                    _id: socket.userId,
                    name: socket.user.name,
                    avatar: socket.user.avatar
                    // Note: socket.user might initially lack these details unless we fetch from DB or store in token
                }
            });
        });

        // --- Follow Events ---
        socket.on('user:follow', (data) => {
            // data: { targetUserId }
            io.to(`user:${data.targetUserId}`).emit('notification:new', {
                type: 'follow',
                message: `User ${socket.user.name || 'someone'} followed you`,
                fromUser: socket.userId
            });

            // Update follower count in real-time?
            io.to(`user:${data.targetUserId}`).emit('user:follower_update', {
                userId: data.targetUserId,
                action: 'increment'
            });
        });


        socket.on('disconnect', () => {
            console.log('Socket disconnected:', socket.id);
            if (socket.userId) {
                onlineUsers.delete(socket.userId);
                io.emit('user:offline', { userId: socket.userId });
            }
        });

        // --- Live Stream Events ---
        socket.on('live:join', async (data) => {
            // data: { liveId }
            const room = `live:${data.liveId}`;
            socket.join(room);

            // Increment Server Viewers
            // In prod, use Redis for accurate count. Here we just increment DB for persistence
            // and broadcast an approximate number or just +1 event
            try {
                const stream = await LiveStream.findByIdAndUpdate(data.liveId, { $inc: { viewers: 1 } }, { new: true });
                io.to(room).emit('live:viewer_update', { viewers: stream ? stream.viewers : 0 });

                // System join message (optional, can get spammy)
                // io.to(room).emit('live:message', {
                //    type: 'system',
                //    text: `${socket.user.name} joined`,
                //    _id: new Date().getTime()
                // });
            } catch (err) {
                console.error(err);
            }
        });

        socket.on('live:leave', async (data) => {
            const room = `live:${data.liveId}`;
            socket.leave(room);
            try {
                const stream = await LiveStream.findByIdAndUpdate(data.liveId, { $inc: { viewers: -1 } }, { new: true });
                io.to(room).emit('live:viewer_update', { viewers: stream ? stream.viewers : 0 });
            } catch (err) {
                console.error(err);
            }
        });

        socket.on('live:message', async (data) => {
            // data: { liveId, text }
            try {
                const msg = await LiveMessage.create({
                    liveStream: data.liveId,
                    user: socket.userId,
                    text: data.text,
                    type: 'text'
                });

                // Populate user info for frontend
                await msg.populate('user', 'username name avatar');

                io.to(`live:${data.liveId}`).emit('live:message', msg);
            } catch (err) {
                console.error("Live Message Error", err);
            }
        });

        socket.on('live:gift', async (data) => {
            // data: { liveId, giftName, icon, cost }
            // In real app, deduct coins here.

            const giftMsg = {
                _id: 'gift-' + Date.now(),
                user: {
                    _id: socket.userId,
                    username: socket.user.username,
                    name: socket.user.name,
                    avatar: socket.user.avatar
                },
                type: 'gift',
                text: `Sent a ${data.giftName}!`,
                gift: data
            };

            // Optionally save gift to DB as a message or Transaction
            io.to(`live:${data.liveId}`).emit('live:message', giftMsg);
        });

        // --- DM/Chat Events (Pure Socket) ---
        socket.on('dm:message', async (data) => {
            // data: { recipientId, text, conversationId, tempId }
            try {
                const { recipientId, text, conversationId, tempId } = data;
                const senderId = socket.userId;

                let convo;

                if (conversationId && !String(conversationId).startsWith('temp_')) {
                    convo = await Conversation.findById(conversationId);
                } else if (recipientId) {
                    // Start new or find by participants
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

                if (!convo) {
                    socket.emit('dm:error', { message: 'Could not send message' });
                    return;
                }

                const messageData = await Message.create({
                    conversationId: convo._id,
                    sender: senderId,
                    text
                });

                const fullMessage = await messageData.populate('sender', 'username name avatar');

                // Update Convo
                convo.lastMessage = text;
                convo.lastMessageAt = Date.now();
                await convo.save();

                // 1. Emit to Sender (Confirm & ID update)
                socket.emit('dm:sent', {
                    tempId: tempId, // To identify which local msg to update
                    message: fullMessage,
                    conversationId: convo._id
                });

                // 2. Emit to Recipient
                const otherParticipantId = convo.participants.find(p => p.toString() !== senderId);
                if (otherParticipantId) {
                    io.to(`user:${otherParticipantId}`).emit('message:new', {
                        ...fullMessage.toObject(),
                        conversationId: convo._id
                    });
                }

            } catch (err) {
                console.error("DM Error", err);
                socket.emit('dm:error', { message: 'Failed to send' });
            }
        });
    });
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
}

module.exports = { initSocket, getIO };
