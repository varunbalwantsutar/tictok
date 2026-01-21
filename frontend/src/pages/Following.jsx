import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsCheckCircleFill } from 'react-icons/bs';
import axios from '../axios';

function Following() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [followingList, setFollowingList] = useState([]);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const [followersList, setFollowersList] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const [followingRes, followersRes] = await Promise.all([
                    axios.get('/v1/users/following'),
                    axios.get('/v1/users/followers')
                ]);

                const mapData = (data) => data.map(u => ({...u, img: u.avatar}));

                setFollowingList(mapData(followingRes.data));
                setFollowersList(mapData(followersRes.data));
            } catch (error) {
                console.error("Failed to fetch data", error);
            }
        }
        fetchData();
    }, []);

    const [currentUserId, setCurrentUserId] = useState(null);

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const u = JSON.parse(userStr);
            setCurrentUserId(u._id || u.id); 
        }
    }, []);

    const handleToggleFollow = async (targetUser) => {
        try {
            await axios.put(`/v1/users/${targetUser._id}/follow`);
            
            // Check if this user was in 'follow back' list or 'following' list
            const isToFollowBack = toFollowBackList.find(u => u._id === targetUser._id);
            
            if (isToFollowBack) {
                 // Move from "Follow Back" to "Following" essentially (UI update)
                 // We add them to followingList and remove from toFollowBackList logic naturally by state update?
                 // Simpler: Just refresh page or update lists manually.
                 setFollowingList(prev => [...prev, {...targetUser, isUnfollowed: false}]);
                 // And since they are now in followingList, they will disappear from toFollowBackList automatically on next render?
                 // No, toFollowBackList is derived during render or useEffect? 
                 // It's better to update state cleanly.
            } else {
                 setFollowingList(prev => prev.map(u => {
                    if (u._id === targetUser._id) {
                        return { ...u, isUnfollowed: !u.isUnfollowed };
                    }
                    return u;
                }));
            }
        } catch (error) {
            console.error("Failed to toggle follow", error);
        }
    };
    
    // Users who follow me but I don't follow them (checking ID existence in followingList)
    // followingList contains users I follow.
    const toFollowBackList = followersList.filter(follower => 
        !followingList.some(following => following._id === follower._id)
    );

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', backgroundColor: 'black', color: 'white', overflow: 'hidden'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                
                {toFollowBackList.length > 0 && (
                    <div style={{width: '100%', maxWidth: '1200px', marginBottom: 40}}>
                         <h3 style={{marginBottom: 15, paddingLeft: 5}}>Follow back</h3>
                         <div style={{
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
                            gap: '12px', 
                        }}>
                            {toFollowBackList.map((user, index) => (
                                <div key={user._id} style={{
                                    backgroundColor: '#1E1E1E', 
                                    borderRadius: '8px', 
                                    padding: '12px', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    border: '1px solid #333'
                                }}>
                                    <img 
                                        src={user.img} 
                                        alt={user.name} 
                                        style={{width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', marginBottom: '8px'}} 
                                    />
                                    <div style={{fontSize: '15px', fontWeight: '700', marginBottom: '4px', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%'}}>
                                        {user.name}
                                    </div>
                                    <div style={{fontSize: '12px', color: '#888', marginBottom: '8px'}}>{user.username}</div>
                                    <button 
                                        onClick={() => handleToggleFollow(user)}
                                        style={{padding: '6px 0', backgroundColor: '#FE2C55', color: 'white', border: 'none', borderRadius: '4px', fontWeight: '600', fontSize: '13px', cursor: 'pointer', width: '100%'}}
                                    >
                                        Follow Back
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            
                <div style={{width: '100%', maxWidth: '1200px'}}>
                     <h3 style={{marginBottom: 15, paddingLeft: 5}}>Following</h3>
                     <div style={{
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', 
                        gap: '12px', 
                    }}>
                        {followingList.map((user, index) => {
                            const theyFollowMe = user.following && currentUserId && user.following.includes(currentUserId);
                            const isFollowing = !user.isUnfollowed; 
                            let btnText = "Following";
                            if (!isFollowing) {
                                btnText = theyFollowMe ? "Follow Back" : "Follow";
                            }

                            return (
                                <div key={index} style={{
                                    backgroundColor: '#161823', 
                                    borderRadius: '8px', 
                                    padding: '12px', 
                                    display: 'flex', 
                                    flexDirection: 'column', 
                                    alignItems: 'center', 
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'transform 0.2s',
                                    border: '1px solid #222'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                >
                                    <img 
                                        src={user.img} 
                                        alt={user.name} 
                                        style={{width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', marginBottom: '8px'}} 
                                    />
                                    <div style={{fontSize: '15px', fontWeight: '700', marginBottom: '4px', textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%'}}>
                                        {user.name}
                                    </div>
                                    <div style={{fontSize: '12px', color: '#888', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '8px'}}>
                                        {user.username} <BsCheckCircleFill color="#20D5EC" size={10} />
                                    </div>
                                    
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation(); 
                                            handleToggleFollow(user);
                                        }}
                                        style={{
                                        marginTop: '4px',
                                        padding: '6px 0',
                                        backgroundColor: isFollowing ? '#333' : '#FE2C55',
                                        color: 'white',
                                        border: isFollowing ? '1px solid #444' : 'none',
                                        borderRadius: '4px',
                                        fontWeight: '600',
                                        fontSize: '13px',
                                        cursor: 'pointer',
                                        width: '100%'
                                    }}>
                                        {btnText}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Following;
