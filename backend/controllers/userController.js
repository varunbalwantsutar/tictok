const User = require('../models/User');

// @desc Get all users (suggested)
// @route GET /api/v1/users
const getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc Get user by ID
// @route GET /api/v1/users/:id
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/v1/users/me
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            user.name = req.body.name || user.name;
            user.username = req.body.username || user.username;
            user.bio = req.body.bio || user.bio;
            user.avatar = req.body.avatar || user.avatar;

            const updatedUser = await user.save();
            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                username: updatedUser.username,
                avatar: updatedUser.avatar,
                bio: updatedUser.bio,
                followersCount: updatedUser.followersCount,
                followingCount: updatedUser.followingCount,
                likesCount: updatedUser.likesCount,
                coins: updatedUser.coins,
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// @desc    Follow or Unfollow a user
// @route   PUT /api/v1/users/:id/follow
// @access  Private
const followUser = async (req, res) => {
    if (req.user.id === req.params.id) {
        return res.status(400).json({ message: "You cannot follow yourself" });
    }

    try {
        const userToFollow = await User.findById(req.params.id);
        const currentUser = await User.findById(req.user.id);

        if (!userToFollow || !currentUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isFollowing = currentUser.following.some(id => id.toString() === req.params.id);

        if (isFollowing) {
            // Unfollow
            await currentUser.updateOne({ $pull: { following: req.params.id }, $inc: { followingCount: -1 } });
            await userToFollow.updateOne({ $pull: { followers: req.user.id }, $inc: { followersCount: -1 } });
            res.json({ message: "Unfollowed user", isFollowing: false });
        } else {
            // Follow
            // Use $addToSet to prevent duplicates natively
            await currentUser.updateOne({ $addToSet: { following: req.params.id }, $inc: { followingCount: 1 } });
            await userToFollow.updateOne({ $addToSet: { followers: req.user.id }, $inc: { followersCount: 1 } });
            res.json({ message: "Followed user", isFollowing: true });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};



// @desc    Get users that current user follows
// @route   GET /api/v1/users/following
// @access  Private
const getFollowing = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('following', '-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user.following);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get mutual friends (users who follow each other)
// @route   GET /api/v1/users/friends
// @access  Private
const getFriends = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        // Find users who are in both following and followers arrays
        // Note: For large datasets, use aggregation. For simple social graph, this is fine.
        // Or simpler: $in both arrays.

        // Approach: Find intersection of IDs
        const followingIds = user.following.map(id => id.toString());
        const followerIds = user.followers.map(id => id.toString());

        const friendIds = followingIds.filter(id => followerIds.includes(id));

        const friends = await User.find({ _id: { $in: friendIds } }).select('-password');
        res.json(friends);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get users that follow current user
// @route   GET /api/v1/users/followers
// @access  Private
const getFollowers = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('followers', '-password');
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user.followers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Search users by username or name
// @route   GET /api/v1/users/search
// @access  Public
const searchUsers = async (req, res) => {
    try {
        const query = req.query.q;
        if (!query) return res.json([]);

        // Search for users where username or name matches regex
        const users = await User.find({
            $or: [
                { username: { $regex: query, $options: 'i' } },
                { name: { $regex: query, $options: 'i' } }
            ]
        }).select('username name avatar followersCount');

        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete user account
// @route   DELETE /api/v1/users/me
// @access  Private
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (user) {
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getUsers, getUserById, updateUserProfile, followUser, getFollowing, getFriends, getFollowers, searchUsers, deleteUser };
