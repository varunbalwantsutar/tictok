const mongoose = require('mongoose');

const videoSchema = mongoose.Schema({
    url: { type: String, required: true },
    channel: { type: String, required: true },
    description: { type: String, required: true },
    song: { type: String, required: true },
    likes: { type: Array, default: [] },
    shares: { type: Number, default: 0 },
    messages: { type: Array, default: [] },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);
