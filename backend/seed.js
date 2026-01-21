const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/tiktok-clone', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => console.log('MongoDB Connected for Seed'))
    .catch(err => console.log(err));

const seedUser = async () => {
    try {
        const newUser = new User({
            username: "tiktok_user",
            email: "test@tiktok.com",
            password: "123456",
            bio: "Hello, I am a seeded user!",
            profileImage: "https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/7db92baab460980c6c49bc33716a49fa~c5_100x100.jpeg?x-expires=1686794400&x-signature=8J%2F8d7%2Fl%2Br%2B%2B%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8%3D",
            followers: ["user1", "user2"], // Mock data
            following: ["user3"]
        });
        await newUser.save();
        console.log("User seeded!");
        mongoose.connection.close();
    } catch (err) {
        console.log(err);
        mongoose.connection.close();
    }
};

seedUser();
