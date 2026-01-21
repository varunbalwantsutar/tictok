import React, { useState } from 'react';
import './EditProfile.css';
import { AiOutlineLeft, AiOutlineCamera, AiOutlineRight } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';

function EditProfile() {
  const navigate = useNavigate();
  const [name, setName] = useState("Vanda Dev");
  const [username, setUsername] = useState("vanda_dev");
  const [bio, setBio] = useState("Just a developer building a TikTok clone. 🚀 #coding");
  const [website, setWebsite] = useState("github.com/vanda");

  const handleSave = () => {
    // Save logic here
    navigate('/profile');
  };

  return (
    <div className="editProfile">
      <div className="editProfile__header">
        <span className="editProfile__headerBtn" onClick={() => navigate('/profile')}>Cancel</span>
        <span className="editProfile__headerTitle">Edit Profile</span>
        <span className="editProfile__headerBtn" onClick={handleSave} style={{ fontWeight: '600', color: '#fe2c55' }}>Save</span>
      </div>

      <div className="editProfile__photoSection">
        <div className="editProfile__imageContainer">
            <img 
                src="https://p16-sign-va.tiktokcdn.com/tos-maliva-avt-0068/7db92baab460980c6c49bc33716a49fa~c5_100x100.jpeg?x-expires=1686794400&x-signature=8J%2F8d7%2Fl%2Br%2B%2B%2F%2F%2F%2F%2F%2F%2F%2F%2F%2F8%3D" 
                alt="profile" 
                className="editProfile__image"
                onError={(e) => {e.target.src = 'https://static.thenounproject.com/png/638636-200.png'}}
            />
            <AiOutlineCamera className="editProfile__cameraIcon" />
        </div>
        <div className="editProfile__changePhotoText">Change photo</div>
      </div>

      <div className="editProfile__fields">
        <div className="editProfile__row">
            <span className="editProfile__label">Name</span>
            <input 
                className="editProfile__input" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
            />
            <AiOutlineRight className="editProfile__rowArrow" />
        </div>
        <div className="editProfile__row">
            <span className="editProfile__label">Username</span>
            <input 
                className="editProfile__input" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
            />
            <AiOutlineRight className="editProfile__rowArrow" />
        </div>
        <div className="editProfile__row">
            <span className="editProfile__label">Bio</span>
            <textarea 
                className="editProfile__input" 
                value={bio} 
                onChange={(e) => setBio(e.target.value)}
                style={{ resize: 'none', height: '60px' }}
            />
        </div>
        <div className="editProfile__row">
            <span className="editProfile__label">Website</span>
            <input 
                className="editProfile__input" 
                value={website} 
                onChange={(e) => setWebsite(e.target.value)} 
            />
            <AiOutlineRight className="editProfile__rowArrow" />
        </div>
      </div>
    </div>
  );
}

export default EditProfile;
