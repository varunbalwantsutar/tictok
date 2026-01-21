const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User'); // Adjust path if needed
const connectDB = require('./config/db');

dotenv.config();

const bulkSeedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected...');

        console.log('Starting bulk user creation (2@gmail.com -> 101@gmail.com)...');

        for (let i = 2; i <= 101; i++) {
            const email = `${i}@gmail.com`;
            // Check if user exists to avoid duplicates error
            const exists = await User.findOne({ email });
            if (exists) {
                console.log(`Skipping ${email} (already exists)`);
                continue;
            }

            const randomSuffix = Math.floor(1000 + Math.random() * 9000);
            const username = `user_${i}_${randomSuffix}`;

            await User.create({
                username: username,
                name: `User ${i}`,
                email: email,
                password: '123456', // will be hashed by pre-save hook
                avatar: `https://i.pravatar.cc/150?u=${i}`
            });
            console.log(`Created user: ${email} (${username})`);
        }

        console.log('Bulk seed complete!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

bulkSeedUsers();
