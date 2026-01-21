import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import axios from '../axios';
import { BsCheckCircleFill, BsChatDotsFill } from 'react-icons/bs';

function Friends() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [friendsList, setFriendsList] = useState([]);
    
    // Fetch friends from API
    useEffect(() => {
        async function fetchFriends() {
            try {
               const { data } = await axios.get('/v1/users/friends');
               const mappedFriends = data.map(u => ({
                   name: u.name,
                   username: u.username,
                   img: u.avatar,
                   bio: u.bio || "Mutual Friend"
               }));
               setFriendsList(mappedFriends);
            } catch (e) {
                console.error("Failed to fetch friends", e);
            }
        }
        fetchFriends();
    }, []);

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100vh', backgroundColor: '#121212', color: 'white', overflow: 'hidden'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', padding: '40px', display: 'flex', flexDirection: 'column'}}>
                
                <h2 style={{fontSize: '24px', marginBottom: '20px', paddingLeft: '10px'}}>Friends</h2>

                <div style={{
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
                    gap: '16px', 
                    width: '100%'
                }}>
                    {friendsList.map((user, index) => (
                        <div key={index} style={{
                            backgroundColor: '#1E1E1E', 
                            borderRadius: '8px', 
                            padding: '20px', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            alignItems: 'center', 
                            position: 'relative',
                            transition: 'background 0.2s',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#262626'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1E1E1E'}
                        >
                            <div style={{position: 'absolute', top: 10, right: 10, cursor: 'pointer', color: '#888'}}>
                                <BsChatDotsFill size={16} /> {/* Message Icon */}
                            </div>

                            <img 
                                src={user.img} 
                                alt={user.name} 
                                style={{
                                    width: '84px', 
                                    height: '84px', 
                                    borderRadius: '50%', 
                                    objectFit: 'cover', 
                                    marginBottom: '12px',
                                    border: '2px solid #1E1E1E'
                                }} 
                            />
                            <div style={{fontSize: '17px', fontWeight: '700', marginBottom: '2px', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%'}}>
                                {user.name}
                            </div>
                            <div style={{fontSize: '13px', color: '#FE2C55', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '4px'}}>
                                {user.username} <BsCheckCircleFill color="#20D5EC" size={12} />
                            </div>
                            <div style={{fontSize: '12px', color: '#AAA', marginBottom: '16px'}}>
                                {user.bio}
                            </div>
                            
                            <div style={{display: 'flex', gap: '10px', width: '100%'}}>
                                <button style={{
                                    flex: 1,
                                    padding: '8px 0',
                                    backgroundColor: '#FE2C55', 
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    cursor: 'pointer'
                                }}>
                                    Follow
                                </button>
                                <button style={{
                                    flex: 1,
                                    padding: '8px 0',
                                    backgroundColor: '#333', 
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    fontWeight: '600',
                                    fontSize: '14px',
                                    cursor: 'pointer'
                                }}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Friends;
