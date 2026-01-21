import React, { useState, useEffect } from 'react';
import { AiOutlineClose, AiOutlineHeart, AiOutlineUser } from 'react-icons/ai';
import { FaCommentDots, FaShare } from 'react-icons/fa';
import './RightPanel.css';

function RightPanel({ video, initialTab, onClose }) {
  const [activeTab, setActiveTab] = useState(initialTab || 'Comments'); // Comments or Creator

  useEffect(() => {
    setActiveTab(initialTab || 'Comments');
  }, [initialTab]);
  const [comments, setComments] = useState([
    { id: 1, user: 'Beka', text: "What's song? 🥰", time: '1-8', likes: 4, avatar: 'https://i.pravatar.cc/150?u=beka' },
    { id: 2, user: 'Melkamu', text: "amennnni 🔥🔥🔥", time: '1-8', likes: 2, avatar: 'https://i.pravatar.cc/150?u=mel' },
    { id: 3, user: 'sileshi', text: "lh l", time: '6d ago', likes: 3, avatar: 'https://i.pravatar.cc/150?u=sil' },
  ]);
  const [commentInput, setCommentInput] = useState("");

  const creatorVideos = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  const handlePost = () => {
      if(!commentInput.trim()) return;
      const newComment = {
          id: Date.now(),
          user: 'You',
          text: commentInput,
          time: 'Just now',
          likes: 0,
          avatar: 'https://i.pravatar.cc/150?u=me' // Placeholder for my avatar
      };
      setComments([newComment, ...comments]);
      setCommentInput('');
  };

  return (
    <div className="rightPanel">
       {/* Header: User Profile Info */}
       <div className="rightPanel__header">
           <div className="rightPanel__closeBtn" onClick={onClose}><AiOutlineClose /></div>
           <div className="rightPanel__userInfo">
               <img src={video.avatar || "https://i.pravatar.cc/150?u=test"} alt="user" className="rightPanel__avatar" />
               <div className="rightPanel__userDetails">
                   <div className="rightPanel__username">elroi__lala</div>
                   <div className="rightPanel__subtext">elroigirma392 · 1-7</div>
               </div>
               <button className="rightPanel__followBtn">Following</button>
           </div>
           
           <div className="rightPanel__description">
               original sound - elroigirma392
               <div className="rightPanel__music">🎵 Gold Coast</div>
           </div>

           <div className="rightPanel__stats">
               <div className="rightPanel__statItem"><AiOutlineHeart /> 1925</div>
               <div className="rightPanel__statItem"><FaCommentDots /> 152</div>
               <div className="rightPanel__statItem"><FaShare /> 154</div>
           </div>
           
           <div className="rightPanel__linkBox">
               <div className="rightPanel__linkText">https://www.seezitt.com/@elroi__lala/video/745...</div>
               <button className="rightPanel__copyBtn">Copy link</button>
           </div>
       </div>

       {/* Tabs */}
       <div className="rightPanel__tabs">
           <div className={`rightPanel__tab ${activeTab === 'Comments' ? 'active' : ''}`} onClick={() => setActiveTab('Comments')}>
               Comments (152)
           </div>
           <div className={`rightPanel__tab ${activeTab === 'Creator' ? 'active' : ''}`} onClick={() => setActiveTab('Creator')}>
               Creator videos
           </div>
       </div>

       {/* Content Area */}
       <div className="rightPanel__content">
           {activeTab === 'Comments' ? (
               <div className="rightPanel__commentsList">
                   {comments.map(c => (
                       <div key={c.id} className="rightPanel__commentItem">
                           <img src={c.avatar} className="rightPanel__commentAvatar" alt="u" />
                           <div className="rightPanel__commentContent">
                               <div className="rightPanel__commentUser">{c.user}</div>
                               <div className="rightPanel__commentText">{c.text}</div>
                               <div className="rightPanel__commentMeta">
                                   {c.time}
                                   <span className="rightPanel__replyBtn">Reply</span>
                               </div>
                           </div>
                           <div className="rightPanel__commentLikes">
                               <AiOutlineHeart />
                               <span>{c.likes}</span>
                           </div>
                       </div>
                   ))}
               </div>
           ) : (
               <div className="rightPanel__videoGrid">
                   {creatorVideos.map(v => (
                       <div key={v} className="rightPanel__gridItem">
                           <img src={`https://picsum.photos/100/150?random=${v}`} alt="thumb" />
                           <div className="rightPanel__gridOverlay">▷ {v * 100}</div>
                       </div>
                   ))}
               </div>
           )}
       </div>

       {/* Comment Input */}
       <div className="rightPanel__footer">
           <input 
             type="text" 
             placeholder="Add comment..." 
             className="rightPanel__input"
             value={commentInput}
             onChange={(e) => setCommentInput(e.target.value)}
           />
            <div className="rightPanel__postBtn" onClick={handlePost} style={{color: commentInput ? '#fe2c55' : '#555'}}>Post</div>
       </div>
    </div>
  );
}

export default RightPanel;
