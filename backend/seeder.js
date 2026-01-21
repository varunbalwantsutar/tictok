const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Post = require('./models/Post');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const seedData = async () => {
    try {
        await User.deleteMany();
        await Post.deleteMany();

        const user1 = await User.create({
            username: "ivanlord11",
            name: "Ivan Lord",
            email: "ivan@test.com",
            password: "password123",
            avatar: "https://i.pravatar.cc/150?u=ivan",
            followersCount: 1200, coins: 100
        });

        const user2 = await User.create({
            username: "sarah_j",
            name: "Sarah Jenkins",
            email: "sarah@test.com",
            password: "password123",
            avatar: "https://i.pravatar.cc/150?u=sarah",
            followersCount: 450
        });

        console.log("Users Created");

        await Post.create([
            {
                user: user1._id,
                videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-sign-1232-large.mp4",
                description: "Chill vibes only 🎵 #neon #night",
                song: "Original Sound - Ivan",
                likes: [user2._id],
                sharesCount: 5
            },
            {
                user: user2._id,
                videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-flowers-1173-large.mp4",
                description: "Nature is beautiful 🌸",
                song: "Spring Vibe",
                likes: [user1._id],
                sharesCount: 12
            }
        ]);

        const validUser1 = await User.findOne({ email: 'ivan@test.com' });
        const validUser2 = await User.findOne({ email: 'sarah@test.com' });

        if (validUser1 && validUser2) {
            // Create Conversation
            const convo = await require('./models/Conversation').create({
                participants: [validUser1._id, validUser2._id],
                lastMessage: 'Hey! Loved your latest video 🔥',
                lastMessageAt: Date.now()
            });

            // Create Messages
            await require('./models/Message').create([
                {
                    conversationId: convo._id,
                    sender: validUser1._id,
                    text: 'Hi Sarah!'
                },
                {
                    conversationId: convo._id,
                    sender: validUser2._id,
                    text: 'Hey! Loved your latest video 🔥'
                }
            ]);
            console.log("Messages Created");

            // Create Live Stream
            await require('./models/LiveStream').create({
                user: validUser2._id,
                title: "Chillin' and coding 💻",
                viewers: 1254,
                status: 'live'
            });
            console.log("Live Streams Created");
        }

        console.log("Seeding Complete");
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedData();
