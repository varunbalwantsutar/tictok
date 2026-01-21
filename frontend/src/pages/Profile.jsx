import React, { useState, useEffect } from 'react';
import './Profile.css';
import LeftSidebar from '../components/LeftSidebar';
import TopNavbar from '../components/TopNavbar';
import RightPanel from '../components/RightPanel';
import SettingsModal from './SettingsModal';
import { AiOutlineSetting, AiOutlineShareAlt, AiOutlineLock, AiOutlineUser, AiOutlineClose } from "react-icons/ai";
import { BsGrid3X3, BsBookmark } from "react-icons/bs";
import { RiEditBoxLine, RiPencilLine } from "react-icons/ri";
import axios from '../axios';
import { useParams } from 'react-router-dom';
import { useSocket } from '../context/SocketContext';

function Profile() {
    const socket = useSocket();
    const { id: routeUserId } = useParams(); // Get user ID from URL if present
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [activeTab, setActiveTab] = useState('videos');
    const [showEditModal, setShowEditModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    
    // User State
    const [currentUserId, setCurrentUserId] = useState(null); // The logged-in user's ID
    const [profileUser, setProfileUser] = useState(null); // The user profile being viewed
    const [loading, setLoading] = useState(true);

    const [isFollowing, setIsFollowing] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);

    // Edit Form State
    const [username, setUsername] = useState('');
    const [name, setName] = useState('');
    const [bio, setBio] = useState('');
    const [avatar, setAvatar] = useState('');

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Fetch User Data
    useEffect(() => {
        async function fetchProfile() {
            setLoading(true);
            try {
                // Get current logged-in user ID first
                let validCurrentUserId = null;
                try {
                    const { data: meData } = await axios.get('/v1/auth/me');
                    setCurrentUserId(meData._id);
                    validCurrentUserId = meData._id;
                } catch (e) {
                   console.log("Not logged in");
                }

                let userData;
                // Determine which profile to load
                if (routeUserId && routeUserId !== validCurrentUserId) {
                    // Fetch other user
                    const { data } = await axios.get(`/v1/users/${routeUserId}`);
                    userData = data;
                    
                    // Check if following
                    if (validCurrentUserId) {
                        const { data: followingData } = await axios.get('/v1/users/following');
                        const isF = followingData.some(u => u._id === routeUserId);
                        setIsFollowing(isF);
                    }

                } else {
                    // Fetch me (re-use meData if available, or fetch again if complex)
                    const { data } = await axios.get('/v1/auth/me');
                    userData = data;
                }

                setProfileUser(userData);
                
                // Initialize form state if it's me
                if (!routeUserId || routeUserId === validCurrentUserId) {
                    setUsername(userData.username);
                    setName(userData.name);
                    setBio(userData.bio || '');
                    setAvatar(userData.avatar || 'https://i.pravatar.cc/150?u=dev');
                }
            } catch (error) {
                console.error("Failed to load profile", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, [routeUserId]);

    const handleSaveProfile = async () => {
        try {
            const { data } = await axios.put('/v1/users/me', {
                name,
                username,
                bio,
                avatar
            });
            setProfileUser(data);
            setShowEditModal(false);
        } catch (error) {
            console.error("Failed to update profile", error);
            alert("Failed to update profile");
        }
    };

    const handleFollowToggle = async () => {
        if (!currentUserId) return alert("Login to follow");
        try {
            await axios.put(`/v1/users/${profileUser._id}/follow`);
            
            if (!isFollowing) {
               if (socket) socket.emit('user:follow', { targetUserId: profileUser._id });
            }

            setIsFollowing(!isFollowing);
            setProfileUser(prev => ({
                ...prev,
                followersCount: (prev.followersCount || 0) + (isFollowing ? -1 : 1)
            }));
        } catch (error) {
            console.error("Follow failed", error);
        }
    };

    // Video State
    const [videos, setVideos] = useState([]);

    // Fetch User Videos when user is loaded
    useEffect(() => {
        if (!profileUser) return;
        async function fetchUserPosts() {
            try {
                const { data } = await axios.get(`/v1/posts?userId=${profileUser._id}`);
                setVideos(data);
            } catch (error) {
                console.error("Failed to fetch user videos", error);
            }
        }
        fetchUserPosts();
    }, [profileUser]);


    // Content Renderer
    const renderContent = () => {
        if (videos.length === 0) {
            return (
                <div className="profile__emptyState">
                    <div className="profile__emptyIcon">
                        <BsGrid3X3 size={40} />
                    </div>
                    <h3>No videos yet</h3>
                    <p>Videos will appear here</p>
                </div>
            );
        }

        return (
            <div className="profile__video-grid">
                {videos.map(video => (
                    <div key={video._id} style={{aspectRatio: '3/4', position: 'relative', backgroundColor: 'black', cursor: 'pointer', overflow: 'hidden'}}>
                        {/* Video Element as Thumbnail (muted/looping on hover typically, here static) */}
                        <video 
                            src={video.videoUrl || video.url} 
                            style={{width: '100%', height: '100%', objectFit: 'cover'}}
                            muted
                            loop
                            onMouseOver={e => e.target.play()}
                            onMouseOut={e => {e.target.pause(); e.target.currentTime = 0;}}
                            onClick={async () => {
                                setSelectedVideo(video);
                                try {
                                    // Increment view count in backend
                                    await axios.put(`/v1/posts/${video._id}/view`);
                                    // Optimistically update local view count
                                    setVideos(prev => prev.map(v => v._id === video._id ? {...v, views: (v.views || 0) + 1} : v));
                                } catch (err) {
                                    console.error("Failed to count view", err);
                                }
                            }}
                        />
                         <div style={{
                            position: 'absolute', bottom: 4, left: 4, color: 'white', 
                            fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 4,
                            textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                        }}>
                             <span style={{fontSize: 14}}>▷</span> {video.views || 0}
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    if (loading) return <div style={{color:'white', padding: 50, textAlign:'center'}}>Loading profile...</div>;
    if (!profileUser) return <div style={{color:'white', padding: 50, textAlign:'center'}}>User not found</div>;

    const isMe = !routeUserId || routeUserId === currentUserId;

    return (
        <div className="profile-page">
            {isDesktop && <TopNavbar />}
            {isDesktop && <LeftSidebar />}
            
            <div className="profile__content">
                <div className="profile__header-desktop">
                    <div className="profile__avatar-container">
                         <img src={profileUser.avatar || 'https://i.pravatar.cc/150?u=dev'} className="profile__avatar-placeholder" alt="" onError={(e) => e.target.style.display='none'} />
                    </div>
                    
                    <div className="profile__info-desktop">
                        <h1 className="profile__username-large">{profileUser.name} <span className="profile__handle">{profileUser.username}</span></h1>
                        
                        <div className="profile__buttons-row">
                            {isMe ? (
                                <>
                                    <button className="profile__edit-btn" onClick={() => setShowEditModal(true)}>
                                        <RiEditBoxLine className="icon" /> Edit profile
                                    </button>
                                    <div className="profile__icon-btn" onClick={() => setShowSettingsModal(true)}>
                                        <AiOutlineSetting />
                                    </div>
                                </>
                            ) : (
                                <button 
                                    className="profile__edit-btn" 
                                    style={{backgroundColor: isFollowing ? '#1E1E1E' : '#FE2C55', color: 'white', border: isFollowing ? '1px solid #444' : 'none'}}
                                    onClick={handleFollowToggle}
                                >
                                    {isFollowing ? 'Following' : 'Follow'}
                                </button>
                            )}
                            <div className="profile__icon-btn"><AiOutlineShareAlt /></div>
                        </div>

                        <div className="profile__stats-row">
                            <span><strong>{profileUser.followingCount || 0}</strong> Following</span>
                            <span><strong>{profileUser.followersCount || 0}</strong> Followers</span>
                            <span><strong>{profileUser.likesCount || 0}</strong> Likes</span>
                        </div>

                        <p className="profile__bio-text">{profileUser.bio || "No bio yet."}</p>
                    </div>
                </div>

                <div className="profile__tabs-container">
                    <div className="profile__tabs-header">
                        <div 
                            className={`profile__tab-item ${activeTab === 'videos' ? 'active' : ''}`}
                            onClick={() => setActiveTab('videos')}
                        >
                            Videos
                        </div>
                        <div 
                            className={`profile__tab-item ${activeTab === 'favorites' ? 'active' : ''}`}
                            onClick={() => setActiveTab('favorites')}
                        >
                            <BsBookmark className="tab-icon" /> Favorites
                        </div>
                        <div 
                            className={`profile__tab-item ${activeTab === 'liked' ? 'active' : ''}`}
                            onClick={() => setActiveTab('liked')}
                        >
                            <AiOutlineLock className="tab-icon" /> Liked
                        </div>
                    </div>
                </div>

                <div className="profile__tab-content">
                    {renderContent()}
                </div>
            </div>

            {/* SETTINGS MODAL */}
            {showSettingsModal && (
                <SettingsModal onClose={() => setShowSettingsModal(false)} />
            )}

            {/* EDIT PROFILE MODAL */}
            {showEditModal && (
                <div className="modal-overlay">
                    <div className="edit-profile-modal">
                        <div className="modal-header">
                            <h2>Edit profile</h2>
                            <button className="close-btn" onClick={() => setShowEditModal(false)}>
                                <AiOutlineClose size={24} />
                            </button>
                        </div>
                        
                        <div className="modal-body">
                            <div className="profile-photo-section">
                                <div className="avatar-edit-wrapper">
                                    <img src={avatar} className="modal-avatar" alt="" />
                                    <div className="edit-icon-overlay">
                                        <RiPencilLine size={18} />
                                    </div>
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <div className="form-label">Username</div>
                                <div className="form-input-container">
                                    <input 
                                        type="text" 
                                        className="form-input" 
                                        value={username} 
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                    <span className="form-link">www.tiktok.com/@{username}</span>
                                    <p className="form-helper">
                                        Usernames can only contain letters, numbers, underscores, and periods. Changing your username will also change your profile link.
                                    </p>
                                </div>
                            </div>

                            <div className="form-group">
                                <div className="form-label">Name</div>
                                <div className="form-input-container">
                                    <input 
                                        type="text" 
                                        className="form-input" 
                                        value={name} 
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                    <p className="form-helper">
                                        Your nickname can only be changed once every 7 days.
                                    </p>
                                </div>
                            </div>

                            <div className="form-group">
                                <div className="form-label">Bio</div>
                                <div className="form-input-container">
                                    <textarea 
                                        className="form-input" 
                                        value={bio} 
                                        onChange={(e) => setBio(e.target.value)}
                                        placeholder="Bio"
                                    />
                                    <span className="char-count">{bio.length}/80</span>
                                </div>
                            </div>
                        </div>

                        <div className="modal-footer">
                            <button className="btn-cancel" onClick={() => setShowEditModal(false)}>Cancel</button>
                            <button 
                                className={`btn-save ${username && name ? 'active' : ''}`} 
                                onClick={handleSaveProfile}
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* VIDEO MODAL (TikTok Style) */}
            {selectedVideo && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', 
                    backgroundColor: 'black'
                }}>
                    {/* Left: Video Player */}
                    <div style={{
                        flex: 1, backgroundColor: 'black', position: 'relative', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div 
                            style={{
                                position: 'absolute', top: 20, left: 20, zIndex: 2002, 
                                width: 40, height: 40, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.15)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white'
                            }}
                            onClick={() => setSelectedVideo(null)}
                        >
                            <AiOutlineClose size={24} />
                        </div>

                       {/* Blur Background */}
                       <div style={{
                           position: 'absolute', inset: 0, 
                           backgroundImage: `url(${selectedVideo.thumbnail || selectedVideo.cover || ''})`, 
                           backgroundSize: 'cover', backgroundPosition: 'center', filter: 'blur(20px)', opacity: 0.3
                       }}></div>

                        <video 
                            src={selectedVideo.videoUrl || selectedVideo.url} 
                            controls 
                            autoPlay 
                            loop 
                            style={{maxHeight: '100%', maxWidth: '100%', zIndex: 1}} 
                        />
                    </div>

                </div>
            )}
        </div>
    );
}

export default Profile;
