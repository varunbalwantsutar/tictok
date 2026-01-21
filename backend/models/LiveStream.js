const mongoose = require('mongoose');

const liveStreamSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    thumbnailUrl: { type: String, default: 'https://picsum.photos/400/250' },
    viewers: { type: Number, default: 0 },
    status: { type: String, enum: ['live', 'ended'], default: 'live' },
    category: { type: String, default: 'General' },
    startedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LiveStream', liveStreamSchema);
