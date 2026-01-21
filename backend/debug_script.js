const io = require('socket.io-client');
const axios = require('axios');
const jwt = require('jsonwebtoken');

const secret = 'supersecretkey123';
// Mock 24-char hex IDs
const user1 = { id: '507f1f77bcf86cd799439011', username: 'user1' };
const user2 = { id: '507f1f77bcf86cd799439012', username: 'user2' };

const token1 = jwt.sign(user1, secret);

const socket = io('http://localhost:5000', {
    auth: { token: `Bearer ${token1}` }
});

console.log("Connecting...");

socket.on('connect', () => {
    console.log("Connected as User 1");
    // Send message to User 2
    socket.emit('dm:message', {
        recipientId: user2.id,
        text: "Hello from debug script",
        tempId: "tmp-123"
    });
});

socket.on('dm:sent', (data) => {
    console.log("DM Sent confirmation received:", data);

    // Now try to fetch conversations via REST
    axios.get('http://localhost:5000/api/v1/conversations', {
        headers: { Authorization: `Bearer ${token1}` }
    })
        .then(res => {
            console.log("Conversations fetched:", res.data);
            if (res.data.length > 0) {
                console.log("SUCCESS: Conversation persisted.");
            } else {
                console.log("FAILURE: Conversation NOT found.");
            }
            process.exit();
        })
        .catch(err => {
            console.error("Fetch error", err.message);
            process.exit(1);
        });
});

socket.on('dm:error', (err) => {
    console.error("DM Error", err);
    process.exit(1);
});

setTimeout(() => {
    console.log("Timeout waiting for response");
    process.exit(1);
}, 5000);
