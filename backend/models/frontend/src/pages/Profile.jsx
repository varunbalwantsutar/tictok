import React, { useState } from 'react';
import './Profile.css';
import { AiOutlineLeft, AiOutlineUser, AiOutlineHeart, AiFillLock, AiOutlineInstagram } from "react-icons/ai";
import { BsGrid3X3 } from "react-icons/bs";
import { FaPlay } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('videos');

  // Placeholder data for grid
  const videos = [1, 2, 3, 4, 5, 6, 7, 8, 9]; 

  return (
    <div className="profile">
      <div className="profile__header">
        <AiOutlineLeft onClick={() => navigate('/')} style={{ cursor: 'pointer', fontSize: '20px' }} />
        <span>Profile name</span>
        <div style={{ cursor:'pointer' }} onClick={() => navigate('/settings')}>☰</div>
      </div>

      <div className="profile__info">
        <img 
            className="profile__image" 
            src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/7db92baab460980c6c49bc33716a49fa~c5_100x100.jpeg?x-expires=1686794400&x-signature=8J%2F8d7%2Fl%2Br%2B%2B%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8%3D" // Placeholder
            src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/7db92baab460980c6c49bc33716a49fa~c5_100x100.jpeg?x-expires=1686794400&x-signature=8J%2F8d7%2F%2Fl%2Br%2B%2B%2F%2F%2F%2F%2F%2F%2F%2F%2F8%3D" // Placeholder
            alt="Profile" 
            onError={(e) => {e.target.src = 'https://static.thenounproject.com/png/638636-200.png'}} // Fallback
        />
        <h2 className="profile__username">@vanda_dev</h2>
        <p className="profile__bio">Just a developer building a TikTok clone. 🚀 #coding</p>
        
        <div className="profile__stats">
            <div className="profile__stat">
                <span className="profile__statCount">{Math.floor(Math.random() * 500)}</span>
                <span className="profile__statLabel">Following</span>
            </div>
            <div className="profile__stat">
                <span className="profile__statCount">{(Math.random() * 100).toFixed(1)}K</span>
                <span className="profile__statLabel">Followers</span>
            </div>
            <div className="profile__stat">
                <span className="profile__statCount">{(Math.random() * 50).toFixed(1)}K</span>
                <span className="profile__statLabel">Likes</span>
            </div>
        </div>

        <div className="profile__actions">
            <button className="profile__button" onClick={() => navigate('/profile/edit')}>
                Edit Profile
            </button>
            <button className="profile__button">
                <AiOutlineInstagram style={{ fontSize: '20px' }} />
            </button>
        </div>
      </div>

      <div className="profile__tabs">
        <div 
            className={`profile__tab ${activeTab === 'videos' ? 'active' : ''}`}
            onClick={() => setActiveTab('videos')}
        >
            <BsGrid3X3 />
        </div>
        <div 
            className={`profile__tab ${activeTab === 'liked' ? 'active' : ''}`}
            onClick={() => setActiveTab('liked')}
        >
            <AiOutlineHeart />
        </div>
        <div 
            className={`profile__tab ${activeTab === 'locked' ? 'active' : ''}`}
            onClick={() => setActiveTab('locked')}
        >
            <AiFillLock />
        </div>
      </div>

      <div className="profile__grid">
        {videos.map((v) => (
            <div key={v} className="profile__gridItem">
                <img 
                    src={`https://picsum.photos/200/300?random=${v}`} 
                    className="profile__gridImage" 
                    alt="thumbnail"
                />
                <div className="profile__gridMetric">
                    <FaPlay size={10} /> 1.2M
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;
