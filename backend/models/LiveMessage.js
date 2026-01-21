const mongoose = require('mongoose');

const liveMessageSchema = new mongoose.Schema({
    liveStream: { type: mongoose.Schema.Types.ObjectId, ref: 'LiveStream', required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true },
    type: { type: String, enum: ['text', 'gift', 'system'], default: 'text' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LiveMessage', liveMessageSchema);
