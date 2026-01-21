const Comment = require('../models/Comment');
const Post = require('../models/Post');

// @desc Get comments for a post
// @route GET /api/v1/posts/:postId/comments
const getComments = async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.postId })
            .populate('user', 'username name avatar')
            .sort({ createdAt: -1 });
        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Add a comment
// @route POST /api/v1/posts/:postId/comments
// @access Private
const addComment = async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Comment cannot be empty" });

    try {
        // Create comment
        const comment = await Comment.create({
            post: req.params.postId,
            user: req.user.id,
            text
        });

        // Update post comment count (Optional but good for performance)
        await Post.findByIdAndUpdate(req.params.postId, { $inc: { commentsCount: 1 } });

        // Populate user for instant frontend display
        await comment.populate('user', 'username name avatar');

        res.status(201).json(comment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get all comments on user's posts
// @route GET /api/v1/comments/received
// @access Private
const getReceivedComments = async (req, res) => {
    try {
        // 1. Find all posts by this user
        const posts = await Post.find({ user: req.user.id }).select('_id');
        const postIds = posts.map(p => p._id);

        // 2. Find comments where post ID is in the list
        const comments = await Comment.find({ post: { $in: postIds } })
            .populate('user', 'username name avatar')
            .populate({
                path: 'post',
                select: 'description url videoUrl thumbnail' // Get post info to show context
            })
            .sort({ createdAt: -1 });

        res.json(comments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getComments, addComment, getReceivedComments };
