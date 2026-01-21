const Post = require('../models/Post');
const User = require('../models/User');

// @desc Get all posts
// @route GET /api/v1/posts
const getPosts = async (req, res) => {
    try {
        let query = {};
        if (req.query.userId) {
            query.user = req.query.userId;
        }
        const posts = await Post.find(query).populate('user', 'username name avatar').sort({ createdAt: -1 });
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Create a post
// @route POST /api/v1/posts
const createPost = async (req, res) => {
    // If authenticated via middleware
    const userId = req.user ? req.user.id : req.body.userId;
    const { url, videoUrl, thumbnailUrl, description, song, privacy, permissions } = req.body;

    // Support both 'url' (frontend) and 'videoUrl' (legacy/seed)
    const finalVideoUrl = url || videoUrl;

    if (!userId || !finalVideoUrl) {
        return res.status(400).json({ message: 'Missing fields: userId or videoUrl' });
    }

    try {
        const post = await Post.create({
            user: userId,
            videoUrl: finalVideoUrl,
            thumbnailUrl: thumbnailUrl || '', // Add thumbnail support
            description,
            song: song || 'Original Sound',
            privacy: privacy || 'Everyone',
            permissions: permissions || {
                allowComments: true,
                allowDuet: true,
                allowStitch: true
            }
        });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Like a post
// @route POST /api/v1/posts/:id/like
// @access Private
const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        // Check if already liked
        const hasLiked = post.likes.includes(req.user.id);

        if (hasLiked) {
            post.likes = post.likes.filter(id => id.toString() !== req.user.id);
        } else {
            post.likes.push(req.user.id);
        }

        await post.save();
        res.json({ likes: post.likes });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Add view to a post
// @route POST /api/v1/posts/:id/view
// @access Public (or Private)
const addView = async (req, res) => {
    try {
        const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true });
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        res.json({ views: post.views });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPosts, createPost, likePost, addView };
