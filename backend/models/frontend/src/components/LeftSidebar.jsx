import React, { useState, useEffect } from 'react';
import './LeftSidebar.css';
import { AiOutlineSearch, AiFillHome, AiOutlineCompass, AiOutlineUser, AiOutlineMessage, AiOutlineVideoCamera, AiOutlinePlusSquare, AiOutlineMenu, AiOutlineHighlight, AiOutlineAudio, AiOutlineQuestionCircle } from 'react-icons/ai';
import { BiGroup } from 'react-icons/bi';
import { BsActivity } from 'react-icons/bs';
import { useNavigate, useLocation } from 'react-router-dom';

function LeftSidebar() {
    const navigate = useNavigate();
    const location = useLocation();
    const [active, setActive] = useState('For You');
    const [collapsed, setCollapsed] = useState(false);

    const toggleCollapse = () => {
        setCollapsed(!collapsed);
    };

    const generalMenuItems = [
        { name: 'Search', icon: <AiOutlineSearch />, route: '/discover' },
        { name: 'For You', icon: <AiFillHome />, route: '/' },
        { name: 'Explore', icon: <AiOutlineCompass />, route: '/explore' },
        { name: 'Following', icon: <BiGroup />, route: '/following' },
        { name: 'Friends', icon: <AiOutlineUser />, route: '/friends' },
        { name: 'Upload', icon: <AiOutlinePlusSquare />, route: '/create' },
        { name: 'Activity', icon: <BsActivity />, route: '/inbox' },
        { name: 'Messages', icon: <AiOutlineMessage />, route: '/inbox' },
        { name: 'LIVE', icon: <AiOutlineVideoCamera />, route: '/live' },
        { name: 'Profile', icon: <AiOutlineUser />, route: '/profile' },
        { name: 'More', icon: <AiOutlineMenu />, route: '/settings' },
    ];
    
    // Creator / Upload Sidebar Items
    const creatorMenuItems = [
        { name: 'Home', icon: <AiFillHome />, route: '/' },
        { name: 'Posts', icon: <AiOutlineMenu />, route: '/create' },
        { name: 'Analytics', icon: <BsActivity />, route: '/analytics' }, 
        { name: 'Comments', icon: <AiOutlineMessage />, route: '/comments' },
        { name: 'Feedback', icon: <AiOutlineUser />, route: '/create' },
    ];

    const isCreatorPage = ['/create', '/analytics', '/comments', '/inspirations'].includes(location.pathname);
    const menuItems = isCreatorPage ? creatorMenuItems : generalMenuItems;

    useEffect(() => {
        // Sync active state with URL
        const currentItem = menuItems.find(item => item.route === location.pathname);
        if (currentItem) setActive(currentItem.name);
        if (location.pathname === '/create') setActive('Posts');
        if (location.pathname === '/analytics') setActive('Analytics');
        if (location.pathname === '/comments') setActive('Comments');
        if (location.pathname === '/inspirations') setActive('Inspirations');
    }, [location.pathname]);

    const followingAccounts = [
        { name: 'neon_girl', avatar: 'https://i.pravatar.cc/150?u=neon' },
        { name: 'fitness_pro', avatar: 'https://i.pravatar.cc/150?u=fit' },
        { name: 'chef_master', avatar: 'https://i.pravatar.cc/150?u=chef' },
        { name: 'travel_bug', avatar: 'https://i.pravatar.cc/150?u=travel' },
    ];

    return (
        <div className={`leftSidebar ${collapsed ? 'collapsed' : ''}`} style={isCreatorPage ? {backgroundColor: 'white', color: 'black', borderRight: '1px solid #e0e0e0'} : {}}>
             <div className="leftSidebar__toggle" onClick={toggleCollapse}>
                {collapsed ? <AiOutlineMenu /> : <AiOutlineMenu />} {/* Using Menu icon as toggle or maybe arrow? User said < arrow but screenshot shows icons. I'll stick to a toggle logic. Actually I'll use a specific arrow at the top based on user feedback 1043 */}
             </div>   {/* Let's use a dedicated arrow at the top or bottom. */}
             {/* Better yet, let's just make the "More" or a header serve as toggle? 
                 The request says "on click of < arrow". I should probably add an arrow at top.
             */}
             <div style={{padding: '10px 20px', cursor: 'pointer', textAlign: collapsed ? 'center' : 'right'}} onClick={toggleCollapse}>
                 {collapsed ? '>>' : '<<'}
             </div>

            {isCreatorPage ? (
                <div className="leftSidebar__menu">
                    {/* Main Creator Items */}
                    {[
                        { name: 'Home', icon: <AiFillHome />, route: '/' },
                        { name: 'Posts', icon: <AiOutlineMenu />, route: '/create' },
                        { name: 'Analytics', icon: <BsActivity />, route: '/analytics' }, 
                        { name: 'Comments', icon: <AiOutlineMessage />, route: '/comments' }
                    ].map(item => (
                        <div key={item.name} className={`leftSidebar__item ${active === item.name ? 'active' : ''}`} onClick={() => { setActive(item.name); navigate(item.route); }}>
                             <span className="leftSidebar__icon">{item.icon}</span>
                             {!collapsed && <span className="leftSidebar__text">{item.name}</span>}
                        </div>
                    ))}
                    
                    {!collapsed && (
                        <>
                            <div style={{fontSize: '11px', fontWeight: 'bold', color: '#888', padding: '15px 10px 5px 10px', textTransform: 'uppercase'}}>Tools</div>
                            {[
                                { name: 'Inspirations', icon: <AiOutlineCompass />, route: '/inspirations' },
                                { name: 'Creator Academy', icon: <AiOutlineHighlight />, route: '/create' },
                                { name: 'Unlimited sounds', icon: <AiOutlineAudio />, route: '/create' }
                            ].map(item => (
                                <div key={item.name} className={`leftSidebar__item`} style={{padding: '10px 10px'}} onClick={() => navigate(item.route)}>
                                     <span className="leftSidebar__icon" style={{fontSize: '20px'}}>{item.icon}</span>
                                     <span className="leftSidebar__text" style={{fontSize: '14px', fontWeight: '400'}}>{item.name}</span>
                                </div>
                            ))}

                            <div style={{fontSize: '11px', fontWeight: 'bold', color: '#888', padding: '15px 10px 5px 10px', textTransform: 'uppercase'}}>Others</div>
                            <div className={`leftSidebar__item`} onClick={() => navigate('/create')}>
                                 <span className="leftSidebar__icon" style={{fontSize: '20px'}}><AiOutlineQuestionCircle /></span>
                                 <span className="leftSidebar__text" style={{fontSize: '14px', fontWeight: '400'}}>Feedback</span>
                            </div>
                        </>
                    )}
                </div>
            ) : (
                <div className="leftSidebar__menu">
                    {generalMenuItems.map((item) => (
                        <div 
                            key={item.name} 
                            className={`leftSidebar__item ${active === item.name ? 'active' : ''}`}
                            onClick={() => {
                                setActive(item.name);
                                navigate(item.route);
                            }}
                        >
                            <span className="leftSidebar__icon">{item.icon}</span>
                            {!collapsed && <span className="leftSidebar__text">{item.name}</span>}
                        </div>
                    ))}
                </div>
            )}

            {!isCreatorPage && (
                <div className="leftSidebar__following">
                   {/* Existing following accounts code */}
                </div>
            )}

            {!collapsed && (
                <div className="leftSidebar__footer">
                    <p>Company</p>
                    <p>Program</p>
                    <p>Terms & Policies</p>
                    <p style={{marginTop: 10, fontSize: 11}}>© 2025 TikTok Clone</p>
                </div>
            )}
        </div>
    );
}

export default LeftSidebar;
