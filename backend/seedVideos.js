const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Video = require('./models/Video');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tiktok-clone', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log('MongoDB Connected for Seed'))
    .catch(err => console.log(err));

const seedVideos = async () => {
    try {
        const videos = [
            {
                url: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4",
                channel: "neon_girl",
                description: "Vibing with the neon lights #neon #vibe",
                song: "Neon Dreams - Original Mix",
                likes: ["u1", "u2"],
                shares: 30,
                messages: ["m1"]
            },
            {
                url: "https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-flowers-1173-large.mp4",
                channel: "nature_lover",
                description: "Beautiful yellow flowers in spring #nature #spring",
                song: "Spring Time - Ambient",
                likes: ["u1"],
                shares: 12,
                messages: []
            }
        ];

        await Video.insertMany(videos);
        console.log("Videos seeded!");
        mongoose.connection.close();
    } catch (err) {
        console.log(err);
        mongoose.connection.close();
    }
};

seedVideos();
