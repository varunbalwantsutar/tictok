import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TopNavbar from '../components/TopNavbar';
import { AiOutlineArrowLeft, AiOutlineSetting, AiOutlineSend, AiOutlineClose, AiOutlineSearch } from 'react-icons/ai';
import './Messages.css';
import axios from '../axios';
import { useSocket } from '../context/SocketContext';

function MessageSettingsModal({ onClose }) {
    // ... (Keep existing modal code)
    const [whoCanSend, setWhoCanSend] = useState('friends');

    return (
        <div className="msg-settings-modal-overlay">
            <div className="msg-settings-modal">
                <div className="msg-settings-header">
                    <h3 className="msg-settings-title">Message settings</h3>
                    <button className="msg-settings-close-btn" onClick={onClose}>
                        <AiOutlineClose size={20} />
                    </button>
                </div>

                <div className="msg-settings-content">
                    <div className="msg-settings-subtitle">Who can send you direct messages</div>
                    <div className="msg-settings-desc">
                        With any option, you can receive messages from users that you've sent messages to. Friends are your followers that you follow back.
                    </div>

                    <div className="msg-settings-options">
                        <div 
                            className={`msg-settings-option ${whoCanSend === 'friends' ? 'selected' : ''}`}
                            onClick={() => setWhoCanSend('friends')}
                        >
                            <div className="msg-radio-outer">
                                <div className="msg-radio-inner"></div>
                            </div>
                            <span>Friends</span>
                        </div>

                        <div 
                            className={`msg-settings-option ${whoCanSend === 'no_one' ? 'selected' : ''}`}
                            onClick={() => setWhoCanSend('no_one')}
                        >
                            <div className="msg-radio-outer">
                                <div className="msg-radio-inner"></div>
                            </div>
                            <span>No one</span>
                        </div>
                    </div>

                     <div className="msg-settings-footer">
                        <button className="msg-btn msg-btn-cancel" onClick={onClose}>Cancel</button>
                        <button className="msg-btn msg-btn-save" onClick={onClose}>Save</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Messages() {
    const navigate = useNavigate();
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [conversations, setConversations] = useState([]);
    const [selectedConvo, setSelectedConvo] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [showSettings, setShowSettings] = useState(false);
    const [currentUserId, setCurrentUserId] = useState(null);

    // Search State
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isSearching, setIsSearching] = useState(false);

    // Responsive Logic
    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // 1. Fetch Conversations & Current User
    useEffect(() => {
        async function fetchInitialData() {
            try {
                // Get Current User ID to determine 'me'
                let uid = currentUserId;
                if (!uid) {
                    const userRes = await axios.get('/v1/auth/me');
                    uid = userRes.data._id || userRes.data.user?._id;
                    setCurrentUserId(uid);
                }

                // Get Conversations
                const convoRes = await axios.get('/v1/conversations');
                
                // Process conversations to show the "Other" participant
                const processedConvos = convoRes.data.reduce((acc, c) => {
                    // Ensure participants exist and are populated
                    if (!c.participants || c.participants.length < 2) return acc;

                    // Find the participant that is NOT me
                    const otherAuth = c.participants.find(p => p && p._id !== uid);
                    
                    if (!otherAuth) return acc; // Skip if invalid

                    acc.push({
                        id: c._id,
                        otherUser: otherAuth,
                        lastMessage: c.lastMessage || 'No messages',
                        time: c.lastMessageAt ? new Date(c.lastMessageAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '',
                        unreadCount: c.unreadCount || 0
                    });
                    return acc;
                }, []);
                setConversations(processedConvos);

            } catch (error) {
                console.error("Failed to fetch messages data", error);
            }
        }
        fetchInitialData();
    }, []);

    // Search Effect
    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setIsSearching(false);
            return;
        }

        const timer = setTimeout(async () => {
            setIsSearching(true);
            try {
                const { data } = await axios.get(`/v1/users/search?q=${searchQuery}`);
                setSearchResults(data);
            } catch (error) {
                console.error("Search failed", error);
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);


// ... (in component)
    const socket = useSocket();

    // 2. Fetch Messages when a Conversation is Selected & Listen for real-time messages
    useEffect(() => {
        if (!selectedConvo || !selectedConvo.id || String(selectedConvo.id).startsWith('temp_')) {
             setMessages([]);
             return;
        }

        async function fetchMessages() {
            try {
                const { data } = await axios.get(`/v1/conversations/${selectedConvo.id}/messages`);
                setMessages(data);
            } catch (error) {
                console.error("Failed to fetch discussion", error);
            }
        }
        fetchMessages();
        
        // Remove polling, use socket event
    }, [selectedConvo]);

    const [onlineUsers, setOnlineUsers] = useState(new Set());
    const [typingStatus, setTypingStatus] = useState({}); // { conversationId: { userId: boolean } }

    useEffect(() => {
        if (!socket) return;
        
        const handleOnlineList = (list) => {
            setOnlineUsers(new Set(list));
        };
        const handleUserOnline = ({ userId }) => {
            setOnlineUsers(prev => new Set(prev).add(userId));
        };
        const handleUserOffline = ({ userId }) => {
            setOnlineUsers(prev => {
                const next = new Set(prev);
                next.delete(userId);
                return next;
            });
        };
        const handleTyping = ({ userId, conversationId }) => {
             setTypingStatus(prev => ({
                 ...prev,
                 [conversationId]: { ...prev[conversationId], [userId]: true }
             }));
        };
        const handleStopTyping = ({ userId, conversationId }) => {
             setTypingStatus(prev => ({
                 ...prev,
                 [conversationId]: { ...prev[conversationId], [userId]: false }
             }));
        };
        
        socket.on('user:online_list', handleOnlineList);
        socket.on('user:online', handleUserOnline);
        socket.on('user:offline', handleUserOffline);
        socket.on('message:typing', handleTyping);
        socket.on('message:stop_typing', handleStopTyping);
        
        // Initial request
        socket.emit('user:get_online');

        return () => {
             socket.off('user:online_list', handleOnlineList);
             socket.off('user:online', handleUserOnline);
             socket.off('user:offline', handleUserOffline);
             socket.off('message:typing', handleTyping);
             socket.off('message:stop_typing', handleStopTyping);
        };
    }, [socket]);
    
    // Typing Emitter Loop
    useEffect(() => {
        if (!socket || !selectedConvo) return;
        
        const isTyping = inputMessage.trim().length > 0;
        const recipientId = selectedConvo.otherUser._id;
        const convoId = selectedConvo.id;

        if (isTyping) {
            socket.emit('message:typing', { recipientId, conversationId: convoId });
        } else {
             socket.emit('message:stop_typing', { recipientId, conversationId: convoId });
        }
        
       // Debounce stop typing if user pauses but text remains? 
       // For simple "WhatsApp like", usually it's while text length > 0 changed recently.
       // A timeout is better.
       
       const timeout = setTimeout(() => {
           if (isTyping) { // If still "isTyping" state but idle
                socket.emit('message:stop_typing', { recipientId, conversationId: convoId });
           }
       }, 2000);
       
       return () => clearTimeout(timeout);

    }, [inputMessage, selectedConvo, socket]);

    // Handle DM Socket Events (Confirmation & Updating new Convos)
    useEffect(() => {
        if (!socket) return;
        
        const handleDMSent = (data) => {
            const { message, conversationId, tempId } = data;
            
            // 1. Update Message List (Replace optimistic one if we were tracking it, or just ensure it's there)
            // For now, we assume optimistic add was done. We might want to update the ID.
             setMessages(prev => prev.map(m => {
                 if (m._id === tempId) return message;
                 return m;
             }));

            // 2. If this was a new conversation (we might still have 'temp_' id locally), update it
            if (selectedConvo && (String(selectedConvo.id).startsWith('temp_') || selectedConvo.id === conversationId)) {
                 // It matches current context
                 if (selectedConvo.id !== conversationId) {
                     // We need to upgrade the conversation ID in state
                     const updatedConvo = {
                         ...selectedConvo,
                         id: conversationId,
                         lastMessage: message.text,
                         time: 'Just now'
                     };
                     setSelectedConvo(updatedConvo);
                     
                     // Update in list too
                     setConversations(prev => prev.map(c => {
                         if (c.id === selectedConvo.id) return updatedConvo;
                         return c;
                     }));
                 }
            }
        };

        socket.on('dm:sent', handleDMSent);
        return () => socket.off('dm:sent', handleDMSent);
    }, [socket, selectedConvo]);


    // Handle incoming messages globally
    useEffect(() => {
        if (!socket) return;

        socket.on('message:new', (newMessage) => {
            // Check if this message belongs to the currently open conversation
            if (selectedConvo && newMessage.conversationId === selectedConvo.id) {
                setMessages(prev => [...prev, newMessage]);
            }

            // Update conversations list (move to top, update last message)
            setConversations(prev => {
                const existingIndex = prev.findIndex(c => c.id === newMessage.conversationId);
                if (existingIndex !== -1) {
                    const updatedConvo = {
                        ...prev[existingIndex],
                        lastMessage: newMessage.text,
                        time: 'Just now',
                        unreadCount: (selectedConvo && selectedConvo.id === newMessage.conversationId) ? 0 : (prev[existingIndex].unreadCount || 0) + 1
                    };
                    const newConvos = [...prev];
                    newConvos.splice(existingIndex, 1);
                    return [updatedConvo, ...newConvos];
                } else {
                    // New conversation initiated by someone else
                    const newConvo = {
                        id: newMessage.conversationId,
                        otherUser: newMessage.sender, // The sender is the "other user" from my perspective
                        lastMessage: newMessage.text,
                        time: 'Just now',
                        unreadCount: 1
                    };
                    return [newConvo, ...prev];
                }
            });
        });

        return () => {
            socket.off('message:new');
        };
    }, [socket, selectedConvo]);

    // 3. Send Message Handler (SOCKET BASED)
    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!inputMessage.trim() || !selectedConvo) return;
        if (!socket) {
             console.error("Socket not connected");
             return;
        }

        const text = inputMessage;
        const tempId = 'local-' + Date.now(); // Temp ID for optimistic update
        const isTempConvo = String(selectedConvo.id).startsWith('temp_') || selectedConvo.id === null;

        // Optimistic Message
        const newMsg = { 
            _id: tempId,
            conversationId: selectedConvo.id,
            text: text,
            sender: { _id: currentUserId, username: 'me' },
            createdAt: new Date().toISOString()
        };
        
        // 1. UI Updates Immediate
        setMessages(prev => [...prev, newMsg]);
        setInputMessage('');
        
        // Update list preview
        setConversations(prev => {
            // Find convo
            const idx = prev.findIndex(c => c.id === selectedConvo.id);
            if (idx !== -1) {
                const updated = { ...prev[idx], lastMessage: text, time: 'Just now' };
                const newArr = [...prev];
                newArr.splice(idx, 1);
                return [updated, ...newArr];
            } else {
                // Should exist if selectedConvo is set, unless it's a temp one that hasn't been added to list fully?
                // In handleSelectUser we added it to list.
                return prev;
            }
        });

        // 2. Emit Socket Event
        const payload = {
            text: text,
            tempId: tempId,
            conversationId: isTempConvo ? null : selectedConvo.id,
            recipientId: selectedConvo.otherUser._id
        };
        
        socket.emit('dm:message', payload);
    };

    const handleSelectUser = (user) => {
        // Check if existing conversation
        const existing = conversations.find(c => c.otherUser._id === user._id);
        if (existing) {
            setSelectedConvo(existing);
            setSearchQuery(''); // Clear search on selection
        } else {
            // Create temp conversation
            const tempId = 'temp_' + user._id;
            const tempConvo = {
                id: tempId,
                otherUser: user,
                lastMessage: '',
                time: '',
                unreadCount: 0
            };
            setSelectedConvo(tempConvo);
            
            // Optimistically add to top of list
            setConversations(prev => [tempConvo, ...prev]);
            
            setSearchQuery(''); // Clear search 
        }
    };

    return (
        <div className="messages-wrapper" style={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            {isDesktop && <TopNavbar hideSearch={true} />}
            
            {showSettings && <MessageSettingsModal onClose={() => setShowSettings(false)} />}

            <div className="messages-page">
                {/* Sidebar */}
                <div className="messages-sidebar">
                    <div className="messages-sidebar-header">
                        <div className="messages-header-left">
                            <div className="messages-back-btn" onClick={() => navigate(-1)}>
                                <AiOutlineArrowLeft size={22} color="white" />
                            </div>
                            <h1 className="messages-header-title">Messages</h1>
                        </div>
                        <div className="messages-settings-btn" onClick={() => setShowSettings(true)}>
                            <AiOutlineSetting size={24} color="white" />
                        </div>
                    </div>
                    
                    {/* Search Bar */}
                    <div className="messages-search-container">
                         <div className="messages-search-wrapper">
                            <AiOutlineSearch size={18} className="messages-search-icon" />
                            <input 
                                type="text" 
                                placeholder="Search users..." 
                                className="messages-search-input"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                         </div>
                    </div>

                    <div className="messages-list">
                        {searchQuery ? (
                            // Search Results
                            <div>
                                {searchResults.length === 0 && <div style={{padding: 20, textAlign: 'center', color: '#666'}}>No users found</div>}
                                {searchResults.map(user => (
                                    <div 
                                        key={user._id} 
                                        className="message-item"
                                        onClick={() => handleSelectUser(user)}
                                    >
                                        <div className="message-avatar">
                                            <img src={user.avatar || 'https://i.pravatar.cc/150'} alt={user.username} />
                                        </div>
                                        <div className="message-info">
                                            <div className="message-name">{user.name || user.username}</div>
                                            <div className="message-preview">@{user.username}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            // Conversation List
                            <>
                                {conversations.length === 0 && <div style={{padding: 20, textAlign: 'center', color: '#666'}}>No conversations yet</div>}
                                {conversations.map(convo => (
                                    <div 
                                        key={convo.id} 
                                        className={`message-item ${selectedConvo?.id === convo.id ? 'active' : ''}`}
                                        onClick={() => setSelectedConvo(convo)}
                                    >
                                        <div className="message-avatar" style={{position: 'relative'}}>
                                            <img src={convo.otherUser.avatar || 'https://i.pravatar.cc/150'} alt={convo.otherUser.username} />
                                            {onlineUsers.has(convo.otherUser._id) && (
                                                <div style={{
                                                    position: 'absolute',
                                                    bottom: 2,
                                                    right: 2,
                                                    width: 10,
                                                    height: 10,
                                                    backgroundColor: '#00e676',
                                                    borderRadius: '50%',
                                                    border: '2px solid #121212'
                                                }}></div>
                                            )}
                                        </div>
                                        <div className="message-info">
                                            <div className="message-header">
                                                <span className="message-name">{convo.otherUser.name || convo.otherUser.username}</span>
                                                <span className="message-time">{convo.time}</span>
                                            </div>
                                            <div className="message-preview">
                                                {typingStatus[convo.id]?.[convo.otherUser._id] ? (
                                                    <span style={{color: '#00e676', fontStyle: 'italic', fontSize: '12px'}}>
                                                        Typing...
                                                    </span>
                                                ) : (
                                                    convo.lastMessage
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </div>
                
                {/* Chat Content */}
                <div className="messages-content-area">
                    {selectedConvo ? (
                        <div className="chat-container">
                            <div className="chat-header">
                                <div style={{position: 'relative'}}>
                                    <img src={selectedConvo.otherUser.avatar || 'https://i.pravatar.cc/150'} alt="" className="chat-header-avatar" />
                                    {onlineUsers.has(selectedConvo.otherUser._id) && (
                                        <div style={{
                                            position: 'absolute',
                                            bottom: 2,
                                            right: 2,
                                            width: 10,
                                            height: 10,
                                            backgroundColor: '#00e676',
                                            borderRadius: '50%',
                                            border: '2px solid #121212'
                                        }}></div>
                                    )}
                                </div>
                                <div style={{display: 'flex', flexDirection: 'column'}}>
                                    <div className="chat-header-name">{selectedConvo.otherUser.name || selectedConvo.otherUser.username}</div>
                                    {typingStatus[selectedConvo.id]?.[selectedConvo.otherUser._id] ? (
                                        <span style={{fontSize: '11px', color: '#00e676'}}>Typing...</span>
                                    ) : onlineUsers.has(selectedConvo.otherUser._id) ? (
                                        <span style={{fontSize: '11px', color: '#aaa'}}>Online</span>
                                    ) : null}
                                </div>
                            </div>
                            
                            <div className="chat-body">
                                {messages.map((msg, idx) => (
                                    <div key={idx} className={`chat-message ${msg.sender._id === currentUserId ? 'sent' : 'received'}`}>
                                        {msg.text}
                                    </div>
                                ))}
                            </div>
                            
                            <form className="chat-input-area" onSubmit={handleSendMessage}>
                                <input 
                                    type="text" 
                                    className="chat-input" 
                                    placeholder="Send a message..." 
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                />
                                <button type="submit" className="chat-send-btn">
                                    <AiOutlineSend size={20} />
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="messages-list-empty messages-empty-container" style={{textAlign: 'center', width: '100%'}}>
                            <div style={{fontSize: '60px', marginBottom: '20px'}}>💬</div>
                            <h3>Select a message</h3>
                            <p>Choose from your existing conversations, start a new one, or just keep swimming.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Messages;
