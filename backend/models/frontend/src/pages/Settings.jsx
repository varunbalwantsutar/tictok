import React, { useState } from 'react';
import './Settings.css';
import { AiOutlineLeft, AiOutlineLock, AiOutlineUser, AiOutlineBell, AiOutlineGlobal, AiOutlineBlock } from "react-icons/ai";
import { BsShieldLock, BsChatDots } from "react-icons/bs";
import { MdOutlinePrivacyTip } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

function Settings() {
  const navigate = useNavigate();
  const [isPrivate, setIsPrivate] = useState(false);

  const togglePrivate = () => {
      setIsPrivate(!isPrivate);
  };

  const handleLogout = () => {
      // Clear token logic here
      navigate('/login');
  };

  return (
    <div className="settings">
        <div className="settings__header">
            <AiOutlineLeft style={{cursor:'pointer', fontSize:'20px'}} onClick={() => navigate('/profile')} />
            <div className="settings__title">Settings and privacy</div>
            <div style={{width: 20}}></div>
        </div>

        <div className="settings__content">
            
            <div className="settings__section">
                <div className="settings__sectionTitle">Account</div>
                
                <div className="settings__item">
                    <AiOutlineUser className="settings__icon" />
                    <div className="settings__label">Manage account</div>
                    <AiOutlineLeft className="settings__arrow" style={{transform: 'rotate(180deg)'}} />
                </div>
                
                <div className="settings__item">
                    <MdOutlinePrivacyTip className="settings__icon" />
                    <div className="settings__label">Privacy</div>
                    <div className="settings__value">Private account</div>
                    <div className={`settings__toggle ${isPrivate ? 'active' : ''}`} onClick={togglePrivate}>
                        <div className="settings__toggleDot"></div>
                    </div>
                </div>

                <div className="settings__item">
                    <BsShieldLock className="settings__icon" />
                    <div className="settings__label">Security</div>
                     <AiOutlineLeft className="settings__arrow" style={{transform: 'rotate(180deg)'}} />
                </div>
            </div>

            <div className="settings__section">
                <div className="settings__sectionTitle">Content & Activity</div>
                
                <div className="settings__item">
                    <AiOutlineBell className="settings__icon" />
                    <div className="settings__label">Push notifications</div>
                     <AiOutlineLeft className="settings__arrow" style={{transform: 'rotate(180deg)'}} />
                </div>
                
                <div className="settings__item">
                    <BsChatDots className="settings__icon" />
                    <div className="settings__label">Comments</div>
                     <AiOutlineLeft className="settings__arrow" style={{transform: 'rotate(180deg)'}} />
                </div>

                <div className="settings__item">
                    <AiOutlineGlobal className="settings__icon" />
                    <div className="settings__label">App language</div>
                    <div className="settings__value">English</div>
                     <AiOutlineLeft className="settings__arrow" style={{transform: 'rotate(180deg)'}} />
                </div>
            </div>

            <div className="settings__logout" onClick={handleLogout}>
                Log out
            </div>

        </div>
    </div>
  );
}

export default Settings;
