import React, { useState, useEffect } from 'react';
import './LeftSidebar.css';
import { 
    AiOutlineSearch, AiFillHome, AiOutlineCompass, AiOutlineUser, 
    AiOutlineMessage, AiOutlineVideoCamera, AiOutlinePlusSquare, 
    AiOutlineMenu, AiOutlineHighlight, AiOutlineAudio, AiOutlineQuestionCircle,
    AiOutlineReload
} from 'react-icons/ai';
import { BiGroup, BiCoinStack } from 'react-icons/bi'; 
import { BsActivity, BsCoin } from 'react-icons/bs';
import { RiCoinLine } from 'react-icons/ri';
import { useNavigate, useLocation } from 'react-router-dom';

function LeftSidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);

    // Standard Navigation Items
    const generalMenuItems = [
        // Search is now separate at the top
        { name: 'For You', icon: <AiFillHome />, route: '/' },
        { name: 'Explore', icon: <AiOutlineCompass />, route: '/explore' },
        { name: 'Following', icon: <BiGroup />, route: '/following' },
        { name: 'Friends', icon: <AiOutlineUser />, route: '/friends' },
        { name: 'Upload', icon: <AiOutlinePlusSquare />, route: '/create' },
        { name: 'Activity', icon: <BsActivity />, route: '/inbox' },
        { name: 'Messages', icon: <AiOutlineMessage />, route: '/messages' },
        { name: 'LIVE', icon: <AiOutlineVideoCamera />, route: '/live' },
        { name: 'Profile', icon: <AiOutlineUser />, route: '/profile' },
        { name: 'More', icon: <AiOutlineMenu />, route: '/settings' },
    ];
    
    const isCreatorPage = ['/create', '/analytics', '/comments', '/inspirations'].includes(location.pathname);

    // --- Creator Sidebar Configuration ---
    // Sectioned data for the Creator/Upload view
    const creatorSections = [
        {
            title: 'MANAGE',
            items: [
                { name: 'Home', icon: <AiFillHome />, route: '/' },
                { name: 'Posts', icon: <AiOutlineMenu />, route: '/create' },
                { name: 'Analytics', icon: <BsActivity />, route: '/analytics' },
                { name: 'Comments', icon: <AiOutlineMessage />, route: '/comments' },
            ]
        },
        {
            title: 'TOOLS',
            items: [
                { name: 'Inspirations', icon: <AiOutlineHighlight />, route: '/inspirations' },
                { name: 'Creator Academy', icon: <AiOutlineQuestionCircle />, route: '/academy' },
                { name: 'Unlimited sounds', icon: <AiOutlineAudio />, route: '/sounds' },
            ]
        },
        {
            title: 'OTHERS',
            items: [
                { name: 'Feedback', icon: <AiOutlineMessage />, route: '/feedback' },
            ]
        }
    ];
    
    // Mock Data for Suggested LIVE Creators
    const suggestedLives = [
        { name: 'ivanlord11', handle: 'Ivan_Lord', viewers: 57, avatar: 'https://i.pravatar.cc/150?u=ivan' },
        { name: 'b1tzstandoff', handle: '💙B1TZ💙', viewers: 114, avatar: 'https://i.pravatar.cc/150?u=bitz' },
        { name: 'brj567', handle: 'BRJ', viewers: 147, avatar: 'https://i.pravatar.cc/150?u=brj' },
        { name: 'nur.abisheva', handle: 'nur.abisheva', viewers: 16, avatar: 'https://i.pravatar.cc/150?u=nur' },
        { name: 'js.judge.saab', handle: 'JS Judge', viewers: 87, avatar: 'https://i.pravatar.cc/150?u=js' },
    ];
    
    // --- Render Logic ---

    // 1. CREATOR SIDEBAR LAYOUT
    if (isCreatorPage) {
        return (
            <div className={`leftSidebar creator-mode ${collapsed ? 'collapsed' : ''}`}>
                <div style={{padding: '16px 8px'}}>
                    <button 
                        className="creator-upload-btn-large" 
                        onClick={() => navigate('/create')}
                    >
                        Upload
                    </button>
                </div>

                <div className="leftSidebar__menu">
                    {creatorSections.map((section, idx) => (
                        <div key={idx} className="creator-section">
                            <div className="creator-section-title">{section.title}</div>
                            {section.items.map((item) => (
                                <div 
                                    key={item.name} 
                                    className={`leftSidebar__item ${location.pathname === item.route ? 'active' : ''}`}
                                    onClick={() => navigate(item.route)}
                                >
                                    <span className="leftSidebar__icon">{item.icon}</span>
                                    <span className="leftSidebar__text">{item.name}</span>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                
                <div className="leftSidebar__footer">
                    <p>© 2025 TikTok Clone</p>
                </div>
            </div>
        );
    }

    // 2. STANDARD SIDEBAR LAYOUT
    return (
        <div className={`leftSidebar ${collapsed ? 'collapsed' : ''}`}>
             
             {/* Search Button (Distinct) */}
             {!collapsed && (
                 <div className="leftSidebar__searchBtn" onClick={() => navigate('/discover')}>
                     <AiOutlineSearch size={20} />
                     <span>Search</span>
                 </div>
             )}

            <div className="leftSidebar__menu">
                {generalMenuItems.map((item) => (
                    <div 
                        key={item.name} 
                        className={`leftSidebar__item ${location.pathname === item.route ? 'active' : ''}`}
                        onClick={() => {
                            navigate(item.route);
                        }}
                    >
                        <span className="leftSidebar__icon">{item.icon}</span>
                        {!collapsed && <span className="leftSidebar__text">{item.name}</span>}
                    </div>
                ))}
            </div>

            {!collapsed && (
                <>
                    {/* Get Coins CTA */}
                    <div className="leftSidebar__coinsCta">
                        <button className="btn-get-coins" onClick={() => navigate('/recharge')}>
                            <RiCoinLine size={20} className="icon-coin-spin"/> Get Coins
                        </button>
                    </div>

                    {/* Suggested LIVE Creators */}
                    <div className="leftSidebar__liveList">
                        <div className="liveList-header">
                            <span>Suggested LIVE creators</span>
                            <AiOutlineReload className="liveList-refresh"/>
                        </div>
                        
                        {suggestedLives.map((user, idx) => (
                            <div key={idx} className="liveList-item" onClick={() => navigate('/live')}>
                                <div className="liveList-avatar-container">
                                    <img src={user.avatar} alt={user.name} className="liveList-avatar" />
                                    <div className="liveList-badge">LIVE</div>
                                </div>
                                <div className="liveList-info">
                                    <div className="liveList-name">{user.name}</div>
                                    <div className="liveList-handle">{user.handle}</div>
                                </div>
                                <div className="liveList-viewers">
                                    {user.viewers}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="leftSidebar__footer">
                        <p>© 2025 TikTok Clone</p>
                    </div>
                </>
            )}
        </div>
    );
}

export default LeftSidebar;
