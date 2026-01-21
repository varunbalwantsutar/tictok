import React, { useState } from 'react';
import './VideoSidebar.css';
import { FaHeart, FaRegHeart, FaCommentDots, FaShare, FaBookmark } from "react-icons/fa";

function VideoSidebar({ likes, shares, messages, onProfileClick }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="videoSidebar">
      <div className="videoSidebar__button" style={{marginBottom: 20, position:'relative'}}>
         <img 
            src="https://i.pravatar.cc/150?u=test" 
            alt="user" 
            style={{width: 45, height: 45, borderRadius: '50%', border: '2px solid white', cursor: 'pointer'}} 
            onClick={() => onProfileClick('Creator')}
         />
         <div style={{position: 'absolute', bottom: -10, left: '50%', transform: 'translateX(-50%)', background: '#fe2c55', borderRadius: '50%', width: 20, height: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'}}>+</div>
      </div>

      <div className="videoSidebar__button">
        {liked ? (
          <FaHeart fontSize="28px" style={{ color: "red" }} onClick={(e) => setLiked(false)} />
        ) : (
          <FaRegHeart fontSize="28px" onClick={(e) => setLiked(true)} />
        )}
        <p>{liked ? likes + 1 : likes}</p>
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
