const axios = require('axios');
const io = require('socket.io-client');

const API_URL = 'http://localhost:5000/api/v1';

async function run() {
    try {
        // 1. Create User A
        const userA = {
            username: 'debugUserA_' + Date.now(),
            name: 'User A',
            email: 'debugA_' + Date.now() + '@test.com',
            password: 'password123'
        };
        console.log("Registering User A...");
        const resA = await axios.post(`${API_URL}/auth/register`, userA);
        const tokenA = resA.data.token;
        const idA = resA.data._id; // Note: response structure is flat in authController
        console.log(`User A registered: ${idA}`);

        // 2. Create User B
        const userB = {
            username: 'debugUserB_' + Date.now(),
            name: 'User B',
            email: 'debugB_' + Date.now() + '@test.com',
            password: 'password123'
        };
        console.log("Registering User B...");
        const resB = await axios.post(`${API_URL}/auth/register`, userB);
        const idB = resB.data._id;
        console.log(`User B registered: ${idB}`);

        // 3. Connect Socket A
        const socket = io('http://localhost:5000', {
            auth: { token: `Bearer ${tokenA}` }
        });

        socket.on('connect', () => {
            console.log("Socket A connected");
            // 4. Send DM
            socket.emit('dm:message', {
                recipientId: idB,
                text: "Hello Real World",
                tempId: "debug-msg-1"
            });
        });

        socket.on('dm:sent', async (data) => {
            console.log("DM Sent confirmation:", data);

            // 5. Check persistence
            try {
                const storedConvos = await axios.get(`${API_URL}/conversations`, {
                    headers: { Authorization: `Bearer ${tokenA}` }
                });
                console.log("Fetched Conversations:", JSON.stringify(storedConvos.data, null, 2));

                if (storedConvos.data.length > 0) {
                    console.log("TEST PASSED: Conversation found.");
                } else {
                    console.log("TEST FAILED: No conversations returned.");
                }
                process.exit(0);
            } catch (e) {
                console.error("Checking persistence failed", e.message);
                process.exit(1);
            }
        });

        socket.on('dm:error', (err) => {
            console.error("Socket Error", err);
            process.exit(1);
        });

    } catch (err) {
        console.error("Setup failed", err.response ? err.response.data : err.message);
        process.exit(1);
    }
}

run();
