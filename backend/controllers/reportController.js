const Report = require('../models/Report');
const Post = require('../models/Post');

// @desc    Create a new report
// @route   POST /api/v1/reports
// @access  Private
const createReport = async (req, res) => {
    const { postId, reason, description } = req.body;

    if (!postId || !reason) {
        return res.status(400).json({ message: 'Post ID and reason are required' });
    }

    try {
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const report = await Report.create({
            reporter: req.user.id,
            reportedPost: postId,
            reason,
            description
        });

        res.status(201).json(report);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createReport };
