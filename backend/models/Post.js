const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoUrl: { type: String, required: true },
    thumbnailUrl: { type: String },
    description: { type: String, default: '' },
    song: { type: String },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    sharesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    tags: [String],
    privacy: { type: String, enum: ['Everyone', 'Friends', 'Private'], default: 'Everyone' },
    permissions: {
        allowComments: { type: Boolean, default: true },
        allowDuet: { type: Boolean, default: true },
        allowStitch: { type: Boolean, default: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);
