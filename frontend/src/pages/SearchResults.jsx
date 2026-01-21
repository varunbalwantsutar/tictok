import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from '../axios';
import TopNavbar from '../components/TopNavbar';
import LeftSidebar from '../components/LeftSidebar';
import { BsCheckCircleFill } from 'react-icons/bs';
import { useSocket } from '../context/SocketContext';

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q');
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

    const [followingIds, setFollowingIds] = useState([]);
    const [currentUserId, setCurrentUserId] = useState(null);
    const socket = useSocket();

    useEffect(() => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            const u = JSON.parse(userStr);
            setCurrentUserId(u._id || u.id);
        }

        async function fetchFollowing() {
            try {
                const { data } = await axios.get('/v1/users/following');
                setFollowingIds(data.map(u => u._id));
            } catch (error) {
                console.error("Failed to fetch following list", error);
            }
        }
        fetchFollowing();
    }, []);

    const handleToggleFollow = async (e, targetUser) => {
        e.stopPropagation(); // Prevent card click
        if (!currentUserId) {
            alert("Please login to follow");
            return;
        }
        try {
            await axios.put(`/v1/users/${targetUser._id}/follow`);
            
            setFollowingIds(prev => {
                if (prev.includes(targetUser._id)) {
                    return prev.filter(id => id !== targetUser._id);
                } else {
                    // Just followed, emit event
                    if (socket) {
                        socket.emit('user:follow', { targetUserId: targetUser._id });
                    }
                    return [...prev, targetUser._id];
                }
            });
            
            // Optionally update the search result user's follower count visually
            setUsers(prev => prev.map(u => {
                 if (u._id === targetUser._id) {
                     const isFollowing = followingIds.includes(targetUser._id); // State before toggle
                     // If we were following, we unfollowed -> count - 1
                     // If we were not following, we followed -> count + 1
                     // Note: followingIds is not yet updated in this closure if we use state directly, 
                     // but we know the action.
                     return {
                         ...u,
                         followersCount: (u.followersCount || 0) + (isFollowing ? -1 : 1)
                     };
                 }
                 return u;
            }));

        } catch (error) {
            console.error("Failed to toggle follow", error);
        }
    };
    
    // ... Rest of the component code (useEffect logic etc.) remains the same but replace_file logic requires me to match structure
    // Since I'm using replace_file_content I will just target the specific areas if possible, but the diff might be complex.
    // I Will rewrite the file to be safe as I did with TopNavbar if it's cleaner, but here SearchResults is simple enough to replace the Top imports and the handleToggleFollow.

    // Using a large replace block for the whole file is safer to avoid "imports in middle" errors.
    
    useEffect(() => {
        if (!query) return;
        
        async function fetchResults() {
            setLoading(true);
            try {
                const { data } = await axios.get(`/v1/users/search?q=${query}`);
                setUsers(data);
            } catch (error) {
                console.error("Search failed", error);
            } finally {
                setLoading(false);
            }
        }
        fetchResults();
    }, [query]);

    return (
        <div style={{display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#121212', color: 'white'}}>
            {isDesktop && <TopNavbar />}
            
            <div style={{display: 'flex', flex: 1, overflow: 'hidden'}}>
                {isDesktop && <LeftSidebar />}
                
                <div style={{flex: 1, overflowY: 'auto', padding: '20px'}}>
                    <h2 style={{marginBottom: 20}}>Search results for "{query}"</h2>
                    
                    {loading && <div>Loading...</div>}
                    
                    {!loading && users.length === 0 && (
                        <div style={{color: '#888'}}>No users found.</div>
                    )}

                    <div style={{display: 'flex', flexDirection: 'column', gap: 10, maxWidth: '800px'}}>
                        {users.map(user => {
                            const isFollowing = followingIds.includes(user._id);
                            const isMe = user._id === currentUserId;

                            return (
                                <div key={user._id} 
                                    onClick={() => navigate(`/user/${user._id}`)}
                                    style={{
                                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                                    backgroundColor: '#1E1E1E', padding: '15px 20px', borderRadius: 8, cursor: 'pointer'
                                }}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: 15}}>
                                        <img src={user.avatar} alt={user.username} style={{width: 60, height: 60, borderRadius: '50%', objectFit: 'cover'}} />
                                        <div>
                                            <div style={{fontWeight: 'bold', fontSize: 18, display: 'flex', alignItems: 'center', gap: 5}}>
                                                {user.username} <BsCheckCircleFill size={14} color="#20D5EC" />
                                            </div>
                                            <div style={{color: '#AAA', fontSize: 14}}>{user.name}</div>
                                            <div style={{color: '#888', fontSize: 13, marginTop: 4}}>
                                                {user.followersCount || 0} Followers
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {!isMe && (
                                        <button 
                                            onClick={(e) => handleToggleFollow(e, user)}
                                            style={{
                                                padding: '8px 24px',
                                                backgroundColor: isFollowing ? '#1E1E1E' : '#FE2C55',
                                                color: isFollowing ? 'white' : 'white',
                                                border: isFollowing ? '1px solid #444' : 'none',
                                                borderRadius: '4px',
                                                fontWeight: '600',
                                                fontSize: '14px',
                                                cursor: 'pointer',
                                                minWidth: '100px'
                                            }}
                                        >
                                            {isFollowing ? 'Following' : 'Follow'}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SearchResults;
