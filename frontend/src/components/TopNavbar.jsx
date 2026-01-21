import React from 'react';
import './TopNavbar.css';
import { AiOutlineSearch, AiOutlinePlus, AiOutlineUser, AiOutlineSetting } from 'react-icons/ai';
import { BiMessageMinus, BiLogOut } from "react-icons/bi";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';

function TopNavbar({ hideSearch = false }) {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const initialQuery = searchParams.get('q') || '';
    const [searchTerm, setSearchTerm] = React.useState(initialQuery);
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);
    
    // Socket & Notifications
    const socket = useSocket();
    const [unreadCount, setUnreadCount] = React.useState(0);

    React.useEffect(() => {
        if (!socket) return;

        socket.on('notification:new', (data) => {
            console.log("New Notification:", data);
            setUnreadCount(prev => prev + 1);
        });

        return () => {
            socket.off('notification:new');
        };
    }, [socket]);


    React.useEffect(() => {
        setSearchTerm(initialQuery);
    }, [initialQuery]);

    const handleSearch = () => {
        if (searchTerm.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
        }
    };
    return (
        <div className="top-navbar">
            <div className="top-navbar__logo" onClick={() => navigate('/')}>
               <img src="https://lf16-tiktok-web.ttwstatic.com/obj/tiktok-web/tiktok-logo-dark.png" alt="TikTok" onError={(e) => {e.target.style.display='none'; e.target.parentElement.innerText = 'TikTok'}} />
            </div>

            {!hideSearch && (
                <div className="top-navbar__search">
                    <input 
                        type="text" 
                        className="top-navbar__searchInput" 
                        placeholder="Search" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                               handleSearch();
                            }
                        }}
                    />
                    <button className="top-navbar__searchButton" onClick={handleSearch}>
                        <AiOutlineSearch />
                    </button>
                </div>
            )}
            
            {hideSearch && <div style={{flex: 1}}></div>}

            <div className="top-navbar__right">
                <button className="top-navbar__upload-btn" onClick={() => navigate('/create')}>
                    <AiOutlinePlus size={20} /> Upload
                </button>
                
                <div className="top-navbar__icon-btn" style={{position: 'relative'}} onClick={() => { setUnreadCount(0); navigate('/messages'); }}>
                    <BiMessageMinus size={26} style={{transform: 'scaleX(-1)'}} /> 
                    {unreadCount > 0 && (
                        <div style={{
                            position: 'absolute', top: -5, right: -5, 
                            backgroundColor: 'red', color: 'white', 
                            borderRadius: '50%', width: '18px', height: '18px', 
                            fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            {unreadCount}
                        </div>
                    )}
                </div>

                <div 
                    className="top-navbar__profile-menu" 
                    style={{position: 'relative'}}
                    onMouseEnter={() => setShowProfileMenu(true)}
                    onMouseLeave={() => setShowProfileMenu(false)}
                >
                    <img 
                        src={JSON.parse(localStorage.getItem('user') || '{}').avatar || "https://i.pravatar.cc/150?u=dev"} 
                        className="top-navbar__avatar" 
                        alt="profile"
                        onClick={() => navigate('/profile')}
                        onError={(e) => e.target.src = 'https://i.pravatar.cc/150?u=dev'}
                    />
                    
                    {showProfileMenu && (
                        <div style={{
                            position: 'absolute',
                            top: '100%',
                            right: 0,
                            width: '200px',
                            backgroundColor: 'white',
                            borderRadius: '8px',
                            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
                            zIndex: 1000,
                            padding: '8px 0',
                            marginTop: '10px'
                        }}>
                             {/* Arrow */}
                             <div style={{
                                position: 'absolute', top: -6, right: 14, 
                                width: 12, height: 12, backgroundColor: 'white', 
                                transform: 'rotate(45deg)', borderLeft: '1px solid transparent', borderTop: '1px solid transparent', boxShadow: '-2px -2px 5px rgba(0,0,0,0.03)'
                             }}></div>

                            <div 
                                onClick={() => navigate('/profile')}
                                style={{padding: '10px 16px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#161823', ':hover': {backgroundColor: '#f8f8f8'}}}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f8f8'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                            >
                                <AiOutlineUser size={20} /> View profile
                            </div>
                             <div 
                                onClick={() => navigate('/settings')}
                                style={{padding: '10px 16px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#161823'}}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f8f8'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                            >
                                <AiOutlineSetting size={20} /> Settings
                            </div>
                            <div style={{height: 1, backgroundColor: '#e0e0e0', margin: '4px 0'}}></div>
                            <div 
                                onClick={() => {
                                    localStorage.removeItem('token');
                                    localStorage.removeItem('user');
                                    window.location.href = '/login';
                                }}
                                style={{padding: '10px 16px', fontSize: '15px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', color: '#161823'}}
                                onMouseEnter={(e) => e.target.style.backgroundColor = '#f8f8f8'}
                                onMouseLeave={(e) => e.target.style.backgroundColor = 'white'}
                            >
                                <span style={{marginLeft: 30}}>Log out</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default TopNavbar;
