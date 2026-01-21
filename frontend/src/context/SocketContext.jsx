import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => {
    return useContext(SocketContext);
};

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);

    useEffect(() => {
        // Try to retrieve token
        let token = localStorage.getItem('token');
        if (!token) {
            const userStr = localStorage.getItem('user');
            if (userStr) {
                try {
                    const user = JSON.parse(userStr);
                    token = user.token;
                } catch (e) {
                    console.error("Error parsing user from localstorage", e);
                }
            }
        }

        if (token) {
            console.log("Initializing socket with token...");
            const newSocket = io('http://localhost:5000', {
                auth: { token: `Bearer ${token}` },
            });

            newSocket.on('connect', () => {
                console.log("Socket connected:", newSocket.id);
            });

            newSocket.on('connect_error', (err) => {
                console.error("Socket connection error:", err.message);
            });

            setSocket(newSocket);

            return () => {
                newSocket.disconnect();
            };
        } else {
            console.log("No token found, skipping socket connection.");
        }
    }, []);

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
};
