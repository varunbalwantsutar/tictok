const Post = require('../models/Post');
const User = require('../models/User');

// @desc Get analytics data
// @route GET /api/v1/analytics
// @access Private
const getAnalytics = async (req, res) => {
    try {
        const userId = req.user.id;

        // 1. Fetch all posts by this user
        const posts = await Post.find({ user: userId });

        // 2. Aggregate Totals
        let totalViews = 0;
        let totalLikes = 0;
        let totalComments = 0;
        let totalShares = 0;

        posts.forEach(post => {
            totalViews += (post.views || 0);
            totalLikes += (post.likes ? post.likes.length : 0);
            totalComments += (post.commentsCount || 0);
            totalShares += (post.sharesCount || 0);
        });

        // 3. Profile Views (Mock for now, or assume stored on User)
        // In a real app, we'd log every profile visit in a separate collection.
        // For this demo, we'll generate a consistent "realistic" number based on followers.
        const user = await User.findById(userId);
        const totalFollowers = user.followersCount || 0;
        const profileViews = Math.floor(totalFollowers * 1.5) + (user.views || 0); // Mock logic

        // 4. Generate Daily Breakdown (Last 7 Days)
        // Since we don't have time-series data for likes/views, we'll distribute the totals
        // psedo-randomly over the last 7 days to create a chart.
        const dates = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            dates.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        }

        // ... (previous code) ...

        const generateTrend = (total) => {
            // Distribute total roughly over 7 slots
            if (total === 0) return Array(7).fill(0);
            let remaining = total;
            const trend = [];
            for (let i = 0; i < 6; i++) {
                const val = Math.floor(Math.random() * (remaining / (7 - i) * 1.5)); // Randomized
                trend.push(val);
                remaining -= val;
            }
            trend.push(Math.max(0, remaining));
            return trend;
        };

        // 5. Content Tab Data
        // Sort posts by most recent (or by likes for "Trending")
        const contentPosts = posts.map(p => ({
            id: p._id,
            description: p.description,
            videoUrl: p.videoUrl,
            likes: p.likes.length,
            views: p.views || 0,
            comments: p.commentsCount || 0,
            shares: p.sharesCount || 0,
            createdAt: p.createdAt
        })).sort((a, b) => b.createdAt - a.createdAt).slice(0, 9); // Top 9 recent

        // 6. Viewers Tab Data (Mocked)
        const viewersData = {
            total: totalViews,
            new: Math.floor(totalViews * 0.2), // 20% new
            trend: generateTrend(totalViews),
            gender: { male: 45, female: 55 },
            age: { "18-24": 40, "25-34": 35, "35+": 25 },
            activeTimes: Array(24).fill(0).map(() => Math.floor(Math.random() * 100))
        };

        // 7. Followers Tab Data (Mocked partially)
        const followersData = {
            total: totalFollowers,
            net: Math.floor(Math.random() * 10), // Mock net gain
            growth_trend: generateTrend(totalFollowers > 10 ? 10 : totalFollowers),
            gender: { male: 50, female: 50 },
            age: { "18-24": 30, "25-34": 50, "35+": 20 },
            activeTimes: Array(24).fill(0).map(() => Math.floor(Math.random() * 100))
        };

        const data = {
            overview: {
                video_views: {
                    total: totalViews,
                    trend: generateTrend(totalViews)
                },
                profile_views: {
                    total: profileViews,
                    trend: generateTrend(profileViews)
                },
                likes: {
                    total: totalLikes,
                    trend: generateTrend(totalLikes)
                },
                comments: {
                    total: totalComments,
                    trend: generateTrend(totalComments)
                },
                shares: {
                    total: totalShares,
                    trend: generateTrend(totalShares)
                },
                followers: {
                    total: totalFollowers,
                    trend: generateTrend(totalFollowers > 10 ? 10 : totalFollowers)
                }
            },
            dates: dates,
            content: contentPosts,
            viewers: viewersData,
            followers: followersData
        };

        res.status(200).json(data);

    } catch (error) {
        console.error("Analytics Error:", error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAnalytics };
