const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Conversation = require('./models/Conversation');

dotenv.config();

const run = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tiktok_clone');

        const user = await User.findOne();
        if (!user) { console.log('No user'); process.exit(); }

        console.log(`User: ${user._id} (${typeof user._id})`);

        // Check raw conversations
        const allConvos = await Conversation.find({});
        console.log(`Total DB Convos: ${allConvos.length}`);

        if (allConvos.length > 0) {
            const c = allConvos[0];
            console.log(`Sample Convo: ${c._id}`);
            console.log(`Participants: ${JSON.stringify(c.participants)}`);

            // Type check
            const p1 = c.participants[0];
            console.log(`P1 Type: ${typeof p1}, Constructor: ${p1.constructor.name}`);
            console.log(`P1 String: ${p1.toString()}`);
            console.log(`User ID String: ${user._id.toString()}`);
            console.log(`Match? ${p1.toString() === user._id.toString()}`);
        }

    } catch (e) { console.error(e); }
    process.exit();
};
run();
