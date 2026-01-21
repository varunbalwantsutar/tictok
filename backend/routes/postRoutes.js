const express = require('express');
const router = express.Router();
const { getPosts, createPost, likePost, addView } = require('../controllers/postController');
const { getComments, addComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getPosts);
router.post('/', protect, createPost);

// Interactions
router.put('/:id/like', protect, likePost);
router.put('/:id/view', addView);
router.get('/:postId/comments', getComments);
router.post('/:postId/comments', protect, addComment);

module.exports = router;
