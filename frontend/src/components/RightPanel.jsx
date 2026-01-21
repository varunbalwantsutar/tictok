import React, { useState, useEffect } from 'react';
import { AiOutlineClose, AiOutlineHeart, AiOutlineUser } from 'react-icons/ai';
import { FaCommentDots, FaShare } from 'react-icons/fa';
import './RightPanel.css';
import axios from '../axios';

function RightPanel({ video, initialTab, onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab || 'Comments'); // Comments or Creator
  const [comments, setComments] = useState([]);
  const [commentInput, setCommentInput] = useState("");
  const [loadingComments, setLoadingComments] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab || 'Comments');
  }, [initialTab]);

  useEffect(() => {
      async function fetchComments() {
          if (!video || !video._id) return;
          setLoadingComments(true);
          try {
              const { data } = await axios.get(`/v1/posts/${video._id}/comments`);
              setComments(data);
          } catch (error) {
              console.error("Failed to fetch comments", error);
          } finally {
              setLoadingComments(false);
          }
      }
      if (activeTab === 'Comments') {
          fetchComments();
      }
  }, [video, activeTab]);

  const [userVideos, setUserVideos] = useState([]);
  const [loadingVideos, setLoadingVideos] = useState(false);

  useEffect(() => {
      async function fetchCreatorVideos() {
          const userId = video.user?._id || video.user;
          if (!userId) return;
          
          setLoadingVideos(true);
          try {
              const { data } = await axios.get(`/v1/posts?userId=${userId}`);
              setUserVideos(data);
          } catch (error) {
              console.error("Failed to fetch creator videos", error);
          } finally {
              setLoadingVideos(false);
          }
      }

      if (activeTab === 'Creator') {
          fetchCreatorVideos();
      }
  }, [video, activeTab]);

  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
      async function checkFollowStatus() {
          let creatorId = video.user?._id || video.user;
          // Ensure creatorId is a string
          if (typeof creatorId === 'object' && creatorId !== null) creatorId = creatorId.toString();
          
          if (!creatorId) return;

          try {
              const { data: currentUser } = await axios.get('/v1/auth/me');
              if (currentUser.following && Array.isArray(currentUser.following)) {
                  // Robust check: compare as strings
                  const isFollowingCreator = currentUser.following.some(id => id.toString() === creatorId.toString());
                  setIsFollowing(isFollowingCreator);
              } else {
                  setIsFollowing(false);
              }
          } catch (error) {
              console.error("Failed to check follow status", error);
          }
      }
      checkFollowStatus();
  }, [video]);

  const handleFollow = async () => {
      let creatorId = video.user?._id || video.user;
       // Ensure creatorId is a string
      if (typeof creatorId === 'object' && creatorId !== null) creatorId = creatorId.toString();
      
      if (!creatorId) return;

      // Optimistic update
      const previousState = isFollowing;
      setIsFollowing(!previousState);

      try {
          await axios.put(`/v1/users/${creatorId}/follow`);
      } catch (error) {
          console.error("Failed to follow/unfollow", error);
          // Revert on failure
          setIsFollowing(previousState);
          alert(error.response?.data?.message || "Action failed");
      }
  };

  const handlePost = async () => {
      if(!commentInput.trim() || !video._id) return;
      
      try {
          const { data } = await axios.post(`/v1/posts/${video._id}/comments`, {
              text: commentInput
          });
          // Add new comment to list
          setComments([data, ...comments]);
          setCommentInput('');
      } catch (error) {
          console.error("Failed to post comment", error);
      }
  };

  if (!video) return null;

  return (
    <div className="rightPanel">
       {/* Header: User Profile Info */}
       <div className="rightPanel__header">
           <div className="rightPanel__closeBtn" onClick={onClose}><AiOutlineClose /></div>
           <div className="rightPanel__userInfo">
               <img src={video.user?.avatar || "https://i.pravatar.cc/150?u=test"} alt="user" className="rightPanel__avatar" />
               <div className="rightPanel__userDetails">
                   <div className="rightPanel__username">{video.user?.username || video.channel}</div>
                   <div className="rightPanel__subtext">{video.user?.name || 'User'} · 1-7</div>
               </div>
                <button 
                    className="rightPanel__followBtn" 
                    onClick={handleFollow}
                    style={{
                        backgroundColor: isFollowing ? 'transparent' : '#fe2c55',
                        border: isFollowing ? '1px solid #d0d0d5' : 'none',
                        color: isFollowing ? '#161823' : 'white'
                    }}
                >
                    {isFollowing ? 'Following' : 'Follow'}
                </button>
           </div>
           
           <div className="rightPanel__description">
               {video.description}
               <div className="rightPanel__music">🎵 {video.song}</div>
           </div>

           <div className="rightPanel__stats">
               <div className="rightPanel__statItem"><AiOutlineHeart /> {video.likes || 0}</div>
               <div className="rightPanel__statItem"><FaCommentDots /> {comments.length || video.messages || 0}</div>
               <div className="rightPanel__statItem"><FaShare /> {video.shares || 0}</div>
           </div>
           
           <div className="rightPanel__linkBox">
               <div className="rightPanel__linkText">https://www.tictok.com/@{video.user?.username}/video/{video._id}</div>
               <button className="rightPanel__copyBtn">Copy link</button>
           </div>
       </div>

       {/* Tabs */}
       <div className="rightPanel__tabs">
           <div className={`rightPanel__tab ${activeTab === 'Comments' ? 'active' : ''}`} onClick={() => setActiveTab('Comments')}>
               Comments ({comments.length})
           </div>
           <div className={`rightPanel__tab ${activeTab === 'Creator' ? 'active' : ''}`} onClick={() => setActiveTab('Creator')}>
               Creator videos
           </div>
       </div>

       {/* Content Area */}
       <div className="rightPanel__content">
           {activeTab === 'Comments' ? (
               <div className="rightPanel__commentsList">
                   {loadingComments && <div style={{padding:20, textAlign:'center'}}>Loading...</div>}
                   {!loadingComments && comments.length === 0 && <div style={{padding:20, textAlign:'center', color:'#888'}}>No comments yet. Be the first to say something!</div>}
                   {comments.map(c => (
                       <div key={c._id || c.id} className="rightPanel__commentItem">
                           <img src={c.user?.avatar || "https://i.pravatar.cc/150?u=anon"} className="rightPanel__commentAvatar" alt="u" />
                           <div className="rightPanel__commentContent">
                               <div className="rightPanel__commentUser">{c.user?.username || c.user}</div>
                               <div className="rightPanel__commentText">{c.text}</div>
                               <div className="rightPanel__commentMeta">
                                   {new Date(c.createdAt || Date.now()).toLocaleDateString()}
                                   <span className="rightPanel__replyBtn">Reply</span>
                               </div>
                           </div>
                           <div className="rightPanel__commentLikes">
                               <AiOutlineHeart />
                               <span>{c.likes || 0}</span>
                           </div>
                       </div>
                   ))}
               </div>
           ) : (
                <div className="rightPanel__videoGrid">
                    {loadingVideos && <div style={{padding:20, textAlign:'center'}}>Loading...</div>}
                    {!loadingVideos && userVideos.length === 0 && <div style={{padding:20, textAlign:'center', color:'#888'}}>No videos yet.</div>}
                    {userVideos.map(v => (
                        <div key={v._id} className="rightPanel__gridItem">
                            <video 
                                src={v.videoUrl || v.url} 
                                style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                muted
                            />
                            <div className="rightPanel__gridOverlay">▷ {v.views || 0}</div>
                        </div>
                    ))}
                </div>
           )}
       </div>

       {/* Comment Input */}
       {/* Comment Input */}
       {(video.permissions?.allowComments !== false) ? (
           <div className="rightPanel__footer">
               <input 
                 type="text" 
                 placeholder="Add comment..." 
                 className="rightPanel__input"
                 value={commentInput}
                 onChange={(e) => setCommentInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handlePost()}
               />
                <div className="rightPanel__postBtn" onClick={handlePost} style={{color: commentInput ? '#fe2c55' : '#555'}}>Post</div>
           </div>
       ) : (
           <div className="rightPanel__footer" style={{justifyContent: 'center', backgroundColor: '#f8f8f8', borderTop: '1px solid #e3e3e4'}}>
               <span style={{color: '#888', fontSize: '14px'}}>Comments are turned off.</span>
           </div>
       )}
    </div>
  );
}

export default RightPanel;
