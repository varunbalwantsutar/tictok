import React, { useState } from 'react';
import './Login.css'; // Use Login container styles
import './CreateProfile.css';
import { AiOutlineClose, AiOutlineCamera, AiFillEdit } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from '../axios';

function CreateProfile() {
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [image, setImage] = useState(null); // Preview URL
  const [imageBase64, setImageBase64] = useState(''); // For Backend
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
      const file = e.target.files[0];
      if (file) {
          // Preview
          setImage(URL.createObjectURL(file));
          
          // Convert to Base64
          const reader = new FileReader();
          reader.onloadend = () => {
              setImageBase64(reader.result);
          };
          reader.readAsDataURL(file);
      }
  };

  const handleNext = async () => {
    // If just skipping or no data changes, maybe just navigate?
    // But user entered data, so we save.
    
    setLoading(true);
    try {
        const payload = {
            username: username,
            bio: bio
        };
        if (imageBase64) {
            payload.avatar = imageBase64;
        }

        const { data } = await axios.put('/v1/users/me', payload);
        
        // Update local storage if needed to keep UI in sync immediately
        const currentUser = JSON.parse(localStorage.getItem('user'));
        if (currentUser) {
            const updatedUser = { ...currentUser, ...data };
            localStorage.setItem('user', JSON.stringify(updatedUser));
        }

        navigate('/profile'); // Go to profile to show off the new details 
    } catch (error) {
        console.error("Failed to create profile", error);
        alert("Failed to save profile. Please ensure you are logged in.");
    } finally {
        setLoading(false);
    }
  };

  const handleSkip = () => {
      navigate('/');
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <div className="loginCloseBtn" onClick={() => navigate('/')}>
            <AiOutlineClose size={15} />
        </div>

        <h1 className="loginTitle" style={{ marginBottom: '10px' }}>Create Profile</h1>
        <p className="otp__subtitle" style={{ textAlign: 'center' }}>Add your details to get started</p>

        <div className="createProfile">
            <div className="cp__photoContainer" onClick={() => document.getElementById('profile-upload').click()}>
                {image ? (
                    <img src={image} alt="profile" style={{width:'100%', height:'100%', borderRadius:'50%', objectFit:'cover'}} />
                ) : (
                    <AiOutlineCamera className="cp__photoIcon" />
                )}
                <div className="cp__editIcon">
                    <AiFillEdit />
                </div>
                <input 
                    type="file" 
                    id="profile-upload" 
                    style={{display: 'none'}} 
                    onChange={handleImageChange}
                    accept="image/*"
                />
            </div>

            <div className="cp__inputGroup">
                <label className="cp__label">Username</label>
                <input 
                    type="text" 
                    className="cp__input" 
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div className="cp__inputGroup">
                <label className="cp__label">Bio</label>
                <textarea 
                    rows={3}
                    className="cp__bioInput"
                    placeholder="Tell us about yourself"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    maxLength={80}
                />
                <div className="cp__charCount">{bio.length}/80</div>
            </div>

            <button 
                className={`loginPE__submit ${loading ? '' : 'active'}`}
                onClick={handleNext}
                style={{ marginTop: '20px' }}
                disabled={loading}
            >
                {loading ? 'Saving...' : 'Next'}
            </button>
            {/* <div className="cp__skip" onClick={handleSkip}>Skip for now</div> */}
        </div>
      </div>
    </div>
  );
}

export default CreateProfile;
