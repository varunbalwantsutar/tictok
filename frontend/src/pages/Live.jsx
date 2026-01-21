import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../context/SocketContext';
import './Live.css';
import LeftSidebar from '../components/LeftSidebar';
import TopNavbar from '../components/TopNavbar';
import { 
    AiOutlinePause, 
    AiOutlineReload, 
    AiOutlineSound, 
    AiOutlineUp, 
    AiOutlineDown,
    AiOutlineBarChart,
    AiOutlineUser,
    AiOutlineHeart,
    AiOutlineShareAlt,
    AiOutlineGift,
    AiOutlineSmile,
    AiOutlineSend
} from "react-icons/ai";
import { BsThreeDots, BsChatDots, BsFullscreen, BsPip } from "react-icons/bs";
import { IoMdClose } from "react-icons/io";
import axios from '../axios';

function Live() {
    const [activeCategory, setActiveCategory] = useState('For You');
    const [selectedStream, setSelectedStream] = useState(null); // State to switch views
    const [streams, setStreams] = useState([]);
    
    // Functionality States
    const socket = useSocket();
    const [chatMessages, setChatMessages] = useState([]);
    const [inputText, setInputText] = useState("");
    const [isFollowing, setIsFollowing] = useState(false);
    const chatScrollRef = useRef(null);

    const categories = [
        "For You", "Following", "Gaming", "Lifestyle", "PUBG Mobile", 
        "Mobile Legends: Bang Bang", "Garena Free Fire", "Grand Theft Auto V", 
        "Roblox", "Fortnite", "Minecraft", "Arena of Valor"
    ];

    const gifts = [
        { name: 'Rose', icon: '🌹', cost: 1 },
        { name: 'Panda', icon: '🐼', cost: 5 },
        { name: 'Slay', icon: '💅', cost: 10 },
        { name: 'Love', icon: '💌', cost: 25 },
        { name: 'Tofu', icon: '🐱', cost: 5 },
        { name: 'Bomb', icon: '💣', cost: 50 },
    ];

    // Fetch Live Streams
    useEffect(() => {
        async function fetchStreams() {
            try {
                const { data } = await axios.get('/v1/live');
                setStreams(data);
                if (data.length > 0) {
                    // Optional: Auto play first stream if needed, or just list them.
                }
            } catch (error) {
                console.error("Failed to fetch streams", error);
            }
        }
        fetchStreams();
    }, []);

    // --- Socket & Chat Logic ---
    useEffect(() => {
        if (!selectedStream || !socket) return;

        // 1. Join Room
        socket.emit('live:join', { liveId: selectedStream._id });

        // 2. Fetch History
        axios.get(`/v1/live/${selectedStream._id}/chat`)
            .then(({ data }) => {
                setChatMessages(data);
            })
            .catch(err => console.error("History fetch error", err));

        // 3. Listeners
        const handleNewMessage = (msg) => {
            setChatMessages((prev) => {
                // Keep last 200 messages
                const updated = [...prev, msg];
                if (updated.length > 200) return updated.slice(updated.length - 200);
                return updated;
            });
        };

        const handleViewerUpdate = (data) => {
            setSelectedStream(prev => ({ ...prev, viewers: data.viewers }));
        };

        socket.on('live:message', handleNewMessage);
        socket.on('live:viewer_update', handleViewerUpdate);

        // Cleanup
        return () => {
            socket.emit('live:leave', { liveId: selectedStream._id });
            socket.off('live:message', handleNewMessage);
            socket.off('live:viewer_update', handleViewerUpdate);
            setChatMessages([]);
        };
    }, [selectedStream, socket]);

    // Scroll chat to bottom on new message
    useEffect(() => {
        if(chatScrollRef.current && selectedStream) {
            chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
        }
    }, [chatMessages, selectedStream]);

    const handleSendMessage = () => {
        if(!inputText.trim() || !socket) return;
        
        socket.emit('live:message', {
            liveId: selectedStream._id,
            text: inputText
        });
        
        setInputText("");
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSendMessage();
    };

    const handleGift = (giftName) => {
        if (!socket) return;
        
        const gift = gifts.find(g => g.name === giftName) || { name: giftName, cost: 1, icon: '🎁' };
        
        socket.emit('live:gift', {
            liveId: selectedStream._id, 
            giftName: gift.name,
            icon: gift.icon,
            cost: gift.cost
        });
    };

    // --- Active Stream View ---
    if (selectedStream) {
        return (
            <div style={{backgroundColor: 'black', height: '100vh', display: 'flex', flexDirection: 'column', width: '100vw', overflow: 'hidden'}}>
                <div style={{ position: 'fixed', top: 0, width: '100%', zIndex: 1000}}>
                    <TopNavbar />
                </div>
                
                <div className="live-stream-layout">
                    {/* Reuse Left Sidebar */}
                    <LeftSidebar />

                    {/* Middle: Video Player Area */}
                    <div className="stream-main-area">
                        <div className="stream-video-container">
                            {/* Video Header Overlay */}
                            <div className="stream-header-overlay">
                                <div className="streamer-profile">
                                    <img src={selectedStream.user?.avatar || "https://i.pravatar.cc/150?u=streamer"} alt="host" className="streamer-avatar" />
                                    <div className="streamer-info">
                                        <div className="streamer-name">{selectedStream.user?.name || selectedStream.user?.username || 'Streamer'} <span className="verified-check">Currently Live</span></div>
                                        <div className="streamer-stats">
                                            <AiOutlineUser /> {selectedStream.viewers} <AiOutlineHeart style={{marginLeft: 8}}/> {selectedStream.viewers * 5}
                                        </div>
                                    </div>
                                </div>
                                <div className="stream-header-actions">
                                    <button className="stream-btn-icon"><AiOutlineShareAlt /></button>
                                    <button className="stream-btn-icon"><BsThreeDots /></button>
                                    <button className="stream-btn-sub">Subscribe</button>
                                    <button 
                                        className="stream-btn-follow" 
                                        style={{backgroundColor: isFollowing ? 'rgba(255,255,255,0.2)' : '#fe2c55'}}
                                        onClick={() => setIsFollowing(!isFollowing)}
                                    >
                                        {isFollowing ? 'Following' : 'Follow'}
                                    </button>
                                </div>
                            </div>

                            {/* Main Video (Black Placeholder) */}
                            <div className="stream-video-content">
                                {/* Simulated Video Feed - In real app, put video element here */}
                                <div style={{width:'100%', height:'100%', display:'flex', alignItems:'center', justifyContent:'center', color:'#555'}}>
                                    <h2>{selectedStream.title}</h2>
                                </div>
                            </div>

                            {/* Video Footer Controls */}
                            <div className="stream-footer-controls">
                                <div className="controls-left">
                                    <AiOutlinePause className="stream-control-icon"/>
                                    <AiOutlineReload className="stream-control-icon"/>
                                </div>
                                <div className="controls-right">
                                    <div className="quality-pill">Source</div>
                                    <BsPip className="stream-control-icon"/>
                                    <BsFullscreen className="stream-control-icon"/>
                                    <AiOutlineSound className="stream-control-icon"/>
                                </div>
                            </div>
                        </div>

                        {/* Gift Bar Section */}
                        <div className="stream-gift-bar">
                            <div className="gift-bar-header">
                                <div className="coin-balance">
                                    Coin Balance: 0 <button className="get-coins-btn">Get Coins</button>
                                </div>
                                <div className="gift-recharge-info">
                                    Send a gift to support the creator!
                                </div>
                            </div>
                            <div className="gift-icons-row">
                                <div className="gift-item active" onClick={() => handleGift("Send")}>
                                    <div className="gift-emoji">🌟</div>
                                    <div className="gift-name">Send</div>
                                    <div className="gift-cost">1</div>
                                </div>
                                {gifts.map(g => (
                                    <div key={g.name} className="gift-item" onClick={() => handleGift(g.name)}>
                                        <div className="gift-emoji">{g.icon}</div>
                                        <div className="gift-name">{g.name}</div>
                                        <div className="gift-cost">{g.cost}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Live Chat */}
                    <div className="stream-chat-sidebar">
                        <div className="chat-sidebar-header">
                            <div className="chat-title">
                                <span className="close-stream-btn" onClick={() => setSelectedStream(null)} style={{cursor:'pointer', marginRight: 10}}><IoMdClose /></span>
                                LIVE chat
                            </div>
                        </div>

                        {/* Top Viewers Ranking */}
                        <div className="chat-ranking">
                            <div className="rank-item rank-1">
                                <span className="rank-num">1</span>
                                <img src="https://i.pravatar.cc/150?u=1" className="rank-avatar"/>
                            </div>
                            <div className="rank-item rank-2">
                                <span className="rank-num">2</span>
                                <img src="https://i.pravatar.cc/150?u=2" className="rank-avatar"/>
                            </div>
                            <div className="rank-item rank-3">
                                <span className="rank-num">3</span>
                                <img src="https://i.pravatar.cc/150?u=3" className="rank-avatar"/>
                            </div>
                        </div>

                        {/* Messages List */}
                        <div className="chat-messages-list" ref={chatScrollRef}>
                            {chatMessages.map((msg, i) => {
                                const isSystem = msg.type === 'system';
                                const isGift = msg.type === 'gift';
                                const username = msg.user ? (msg.user.username || msg.user.name) : 'User';
                                const avatar = msg.user?.avatar || `https://i.pravatar.cc/150?u=${i}`;
                                
                                return (
                                    <div key={i} className={`chat-msg-row ${isGift ? 'gift-msg' : ''}`}>
                                        <img src={avatar} className="chat-msg-avatar" alt="av"/>
                                        <div className="chat-msg-content">
                                            <span className="chat-msg-user">{username}</span>
                                            <span className="chat-msg-text" style={{ color: isGift ? '#ffdd59' : 'inherit' }}>
                                                {msg.text}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                            <div className="system-msg">
                                <div className="tiktok-icon-small">🎵</div>
                                Welcome to TikTok LIVE! Have fun interacting with others in real time.
                            </div>
                        </div>

                        {/* Chat Input */}
                        <div className="chat-input-area">
                            <div className="chat-input-wrapper">
                                <input 
                                    type="text" 
                                    placeholder="Say something nice" 
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                />
                                <AiOutlineSmile className="input-icon right" />
                            </div>
                            <button className="chat-gift-btn"><AiOutlineGift /></button>
                            <button className="chat-heart-btn" onClick={() => handleGift("Heart")}><AiOutlineHeart /></button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // --- Default Browse View ---
    return (
        <div style={{backgroundColor: 'black'}}>
             <div style={{ position: 'fixed', top: 0, width: '100%', zIndex: 1000}}>
                <TopNavbar />
            </div>

            <div className="live-page-container" style={{paddingTop: '60px'}}>
                <LeftSidebar />
                
                <div className="live-content">
                    {/* Navigation Pills */}
                    <div className="live-nav-pills">
                        {categories.map(cat => (
                            <div 
                                key={cat} 
                                className={`live-pill ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => setActiveCategory(cat)}
                            >
                                {cat}
                            </div>
                        ))}
                    </div>

                    {/* Main Live Player (Demo for Browse) */}
                    {streams.length > 0 && (
                        <div className="live-main-player-container">
                            <div className="live-video-placeholder-gradient"></div>
                            <div className="live-player-overlay">
                                <div className="live-overlay-top">
                                    <div className="live-badges"><span className="badge-live">LIVE</span></div>
                                    <div className="live-host-info">
                                        <img src={streams[0].user?.avatar || "https://i.pravatar.cc/150?u=lota"} alt="Host" className="live-host-avatar" />
                                        <div className="live-host-details">
                                            <div className="live-host-name">{streams[0].user?.name || streams[0].user?.username}</div>
                                            <div className="live-viewer-count">{streams[0].viewers} watching</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="live-center-action">
                                    <button className="btn-watch-live" onClick={() => setSelectedStream(streams[0])}>
                                        Click to watch LIVE
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Streams Grid */}
                    <div className="live-section-header">
                        <div className="live-section-title">Recommmended</div>
                        <div className="live-view-all">View all</div>
                    </div>

                    <div className="live-grid">
                        {streams.map(item => (
                            <div key={item._id} className="live-card" onClick={() => setSelectedStream(item)}>
                                <div style={{position:'relative'}}>
                                    <img src={item.thumbnailUrl} alt={item.title} className="live-card-thumb" />
                                    <div className="live-card-badge">
                                        LIVE <AiOutlineUser /> {item.viewers}
                                    </div>
                                </div>
                                <div className="live-card-info">
                                    <div className="live-card-title">{item.title}</div>
                                    <div className="live-card-user">{item.user?.username}</div>
                                </div>
                            </div>
                        ))}
                        {streams.length === 0 && <div style={{color: '#666', padding: 20}}>No live streams active right now.</div>}
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Live;
