const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUserProfile, followUser, getFollowing, getFriends, getFollowers, searchUsers, deleteUser } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getUsers);
router.get('/search', searchUsers); // Public search
router.get('/following', protect, getFollowing);
router.get('/followers', protect, getFollowers);
router.get('/friends', protect, getFriends);
router.get('/:id', getUserById);
router.put('/me', protect, updateUserProfile);
// @desc    Delete user account
router.delete('/me', protect, deleteUser);
router.put('/:id/follow', protect, followUser);

module.exports = router;
