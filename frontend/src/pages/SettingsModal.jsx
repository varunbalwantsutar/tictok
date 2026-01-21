import React, { useState } from 'react';
import axios from '../axios';
import { useNavigate } from 'react-router-dom';
import './SettingsModal.css';
import { 
    AiOutlineUser, 
    AiOutlineLock, 
    AiOutlineBell, 
    AiOutlineVideoCamera,
    AiOutlineRight,
    AiOutlineClose,
    AiOutlineInfoCircle
} from "react-icons/ai";
import { BsMegaphone, BsShop, BsHourglassSplit } from "react-icons/bs";
import { RxExternalLink } from "react-icons/rx";

function SettingsModal({ onClose }) {
    const [activeSection, setActiveSection] = useState('manage_account');

    // State for toggles
    const [privateAccount, setPrivateAccount] = useState(false);
    const [allowBrowserNotif, setAllowBrowserNotif] = useState(false);
    const [businessAccount, setBusinessAccount] = useState(false);
    const [personalizedAds, setPersonalizedAds] = useState(true);
    const [screenTimeUpdates, setScreenTimeUpdates] = useState(false);
    const navigate = useNavigate();

    const handleDeleteAccount = async () => {
        if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
            try {
                await axios.delete('/v1/users/me');
                localStorage.removeItem('user');
                // Force a reload or navigate to home essentially logging out
                window.location.href = '/login'; 
            } catch (error) {
                console.error("Delete failed", error);
                alert("Failed to delete account.");
            }
        }
    };

    const renderContent = () => {
        switch (activeSection) {
            case 'manage_account':
                return (
                    <div>
                        <h3 className="settings-section-title">Manage account</h3>
                        <div className="settings-group-title">Account control</div>
                        <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Delete account</div>
                            </div>
                            <div className="settings-action-text red" onClick={handleDeleteAccount}>Delete</div>
                        </div>
                    </div>
                );
            case 'privacy':
                return (
                    <div>
                        <h3 className="settings-section-title">Privacy</h3>
                        <div className="settings-group-title">Discoverability</div>
                        <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Private account</div>
                                <div className="settings-row-desc">
                                    With a private account, only users you approve can follow you and watch your videos. Your existing followers won't be affected.
                                </div>
                            </div>
                            <div className={`t-toggle ${privateAccount ? 'active' : ''}`} onClick={() => setPrivateAccount(!privateAccount)}>
                                <div className="t-toggle-handle"></div>
                            </div>
                        </div>
                        <div className="settings-group-title">Data</div>
                        <div className="settings-row clickable">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Download your data</div>
                                <div className="settings-row-desc">Get a copy of your Seezitt data</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                    </div>
                );
            case 'push_notifications':
                return (
                    <div>
                        <h3 className="settings-section-title">Push notifications</h3>
                        <div className="settings-group-title">Desktop notifications</div>
                        <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Allow in browser</div>
                                <div className="settings-row-desc">
                                    Stay on top of notifications for likes, comments, the latest videos, and more on desktop. You can turn them off anytime.
                                </div>
                            </div>
                            <div className={`t-toggle ${allowBrowserNotif ? 'active' : ''}`} onClick={() => setAllowBrowserNotif(!allowBrowserNotif)}>
                                <div className="t-toggle-handle"></div>
                            </div>
                        </div>
                        
                        <div className="settings-group-title">Your preferences</div>
                        <div className="settings-row-desc" style={{marginBottom: '20px'}}>
                            Your preferences will be synced automatically to the Seezitt app.
                        </div>

                        <div className="settings-row clickable">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Interactions</div>
                                <div className="settings-row-desc">Likes, comments, new followers, mentions and tags</div>
                            </div>
                            <AiOutlineRight className="chevron-right" /> 
                        </div>

                         <div className="settings-row clickable">
                            <div className="settings-row-info">
                                <div className="settings-row-label">In-app notifications</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                    </div>
                );
             case 'business_account':
                return (
                    <div>
                        <h3 className="settings-section-title">Business account</h3>
                        <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Business account</div>
                                <div className="settings-row-desc">
                                    Access marketing tools & exclusive features through your business account to better connect with viewers.
                                </div>
                            </div>
                            <div className={`t-toggle ${businessAccount ? 'active' : ''}`} onClick={() => setBusinessAccount(!businessAccount)}>
                                <div className="t-toggle-handle"></div>
                            </div>
                        </div>
                    </div>
                );
             case 'ads':
                return (
                    <div>
                        <h3 className="settings-section-title">Ads</h3>
                        <div className="settings-group-title">Manage the ads you see</div>
                        <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">How your ads are personalized</div>
                                <div className="settings-row-desc">Change factors used to personalize the ads you see.</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                        <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Mute advertisers</div>
                                <div className="settings-row-desc">Mute ads from specific advertisers who showed you ads recently on Seezitt.</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>

                        <div className="settings-group-title">Manage your off-Seezitt data</div>
                         <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Personalized ads</div>
                                <div className="settings-row-desc">
                                    If enabled, you will see personalized ads from Seezitt and its partners based on your activity on and off Seezitt. Note that if you do not choose this option, you will still receive ads but they may not be relevant to you.
                                </div>
                            </div>
                            <div className={`t-toggle ${personalizedAds ? 'active' : ''}`} onClick={() => setPersonalizedAds(!personalizedAds)}>
                                <div className="t-toggle-handle"></div>
                            </div>
                        </div>
                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Disconnect advertisers</div>
                                <div className="settings-row-desc">Stop tailoring ads with your off-Seezitt data from an advertiser.</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Clear off-Seezitt data</div>
                                <div className="settings-row-desc">Clear the off-Seezitt data that advertisers have shared about you.</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                    </div>
                );
            case 'screen_time':
                return (
                    <div>
                         <div style={{display:'flex', alignItems:'center', gap: '8px', marginBottom: '8px'}}>
                            <h3 className="settings-section-title" style={{marginBottom:0}}>Screen time</h3>
                            <AiOutlineInfoCircle style={{color:'rgba(255,255,255,0.5)'}} />
                         </div>
                        
                        <div className="settings-group-title">Daily screen time</div>
                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Daily screen time</div>
                                <div className="settings-row-desc">Get notified if you reach your time on Seezitt.</div>
                            </div>
                            <div className="settings-action-text" style={{color: '#888', fontWeight: 400}}>Off <AiOutlineRight className="chevron-right" style={{marginLeft: 10}}/></div>
                        </div>
                        
                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Screen time breaks</div>
                                <div className="settings-row-desc">Get reminded to take breaks from scrolling.</div>
                            </div>
                            <div className="settings-action-text" style={{color: '#888', fontWeight: 400}}>Off <AiOutlineRight className="chevron-right" style={{marginLeft: 10}}/></div>
                        </div>

                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Sleep reminders</div>
                                <div className="settings-row-desc">Get reminded about your sleep time.</div>
                            </div>
                            <div className="settings-action-text" style={{color: '#888', fontWeight: 400}}>Off <AiOutlineRight className="chevron-right" style={{marginLeft: 10}}/></div>
                        </div>

                         <div className="settings-group-title">Weekly screen time updates</div>
                         <div className="settings-row">
                            <div className="settings-row-info">
                                <div className="settings-row-label">Weekly screen time updates</div>
                                <div className="settings-row-desc">Stay updated on your time from your Inbox.</div>
                            </div>
                            <div className={`t-toggle ${screenTimeUpdates ? 'active' : ''}`} onClick={() => setScreenTimeUpdates(!screenTimeUpdates)}>
                                <div className="t-toggle-handle"></div>
                            </div>
                        </div>

                        <div className="settings-group-title">Summary</div>
                         <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-desc">Your weekly metrics include your time on the app and on seezitt.com.</div>
                            </div>
                            <AiOutlineRight className="chevron-right" style={{transform:'rotate(90deg)'}}/>
                        </div>

                        <div className="settings-group-title">Help and resources</div>
                         <div className="settings-row clickable no-border">
                             <div className="settings-row-info">
                                <div className="settings-row-desc">Digital wellbeing tips</div>
                            </div>
                            <RxExternalLink style={{color:'#fe2c55', fontSize: '18px'}} />
                        </div>
                    </div>
                );
             case 'content_preferences':
                return (
                     <div>
                        <h3 className="settings-section-title">Content preferences</h3>
                        <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Filter video keywords</div>
                            </div>
                            <AiOutlineRight className="chevron-right" />
                        </div>
                        <div className="settings-row clickable">
                             <div className="settings-row-info">
                                <div className="settings-row-label">Restricted mode</div>
                            </div>
                            <div className="settings-action-text" style={{color: '#888', fontWeight: 400}}>Off <AiOutlineRight className="chevron-right" style={{marginLeft: 10}}/></div>
                        </div>
                     </div>
                );
            default:
                return <div>Select a section</div>;
        }
    };

    return (
        <div className="settings-modal-overlay">
            <div className="settings-modal-container">
                <div className="settings-modal-header">
                    <h2>Settings</h2>
                    <button className="close-btn" onClick={onClose}>
                        <AiOutlineClose size={24} color="white" />
                    </button>
                </div>
                
                <div className="settings-modal-body">
                    <div className="settings-modal-sidebar">
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'manage_account' ? 'active' : ''}`}
                            onClick={() => setActiveSection('manage_account')}
                        >
                            <AiOutlineUser size={22} /> Manage account
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'privacy' ? 'active' : ''}`}
                            onClick={() => setActiveSection('privacy')}
                        >
                            <AiOutlineLock size={22} /> Privacy
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'push_notifications' ? 'active' : ''}`}
                            onClick={() => setActiveSection('push_notifications')}
                        >
                            <AiOutlineBell size={22} /> Push notifications
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'business_account' ? 'active' : ''}`}
                            onClick={() => setActiveSection('business_account')}
                        >
                            <BsShop size={20} /> Business account
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'ads' ? 'active' : ''}`}
                            onClick={() => setActiveSection('ads')}
                        >
                            <BsMegaphone size={20} /> Ads
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'screen_time' ? 'active' : ''}`}
                            onClick={() => setActiveSection('screen_time')}
                        >
                            <BsHourglassSplit size={20} /> Screen time
                        </div>
                        <div 
                            className={`settings-modal-sidebar__item ${activeSection === 'content_preferences' ? 'active' : ''}`}
                            onClick={() => setActiveSection('content_preferences')}
                        >
                            <AiOutlineVideoCamera size={22} /> Content preferences
                        </div>
                    </div>

                    <div className="settings-modal-content">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsModal;
