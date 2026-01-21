import React, { useState } from 'react';
import axios from '../axios';

import { FaHeart, FaRegHeart, FaCommentDots, FaShare, FaBookmark } from "react-icons/fa";

function VideoSidebar({ id, avatar, likes, shares, messages, onProfileClick }) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleLike = async () => {
    try {
        const { data } = await axios.put(`/v1/posts/${id}/like`);
        // data.likes is the array of user ids.
        setLikeCount(data.likes.length);
        setLiked(!liked); 
    } catch (error) {
        console.error("Failed to like post", error);
    }
  };

  return (
    <div className="videoSidebar">
      <div className="videoSidebar__button" style={{marginBottom: 20, position:'relative'}}>
         <img 
            src={avatar || "https://i.pravatar.cc/150?u=test"} 
            alt="user" 
            style={{width: 45, height: 45, borderRadius: '50%', border: '2px solid white', cursor: 'pointer', objectFit: 'cover'}} 
            onClick={() => onProfileClick('Creator')}
         />
         <div style={{position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)', background: '#fe2c55', borderRadius: '50%', width: 20, height: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'}}>+</div>
      </div>

      <div className="videoSidebar__button">
        {liked ? (
          <FaHeart fontSize="28px" style={{ color: "red" }} onClick={handleLike} />
        ) : (
          <FaRegHeart fontSize="28px" onClick={handleLike} />
        )}
        <p>{likeCount}</p>
      </div>

      <div className="videoSidebar__button">
        <FaCommentDots fontSize="28px" onClick={() => onProfileClick('Comments')} />
        <p>{messages}</p>
      </div>

      <div className="videoSidebar__button">
        <FaBookmark fontSize="28px" style={{color: 'white'}} onClick={() => onProfileClick('Bookmark')} />
        <p>Save</p>
      </div>

      <div className="videoSidebar__button">
        <FaShare fontSize="28px" onClick={() => onProfileClick('Share')} />
        <p>{shares}</p>
      </div>
    </div>
  );
}

export default VideoSidebar;
