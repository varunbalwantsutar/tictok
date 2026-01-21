import React, { useState, useEffect } from 'react';
import '../App.css';
import Video from '../components/Video';
import axios from '../axios';
import LeftSidebar from '../components/LeftSidebar';
import RightPanel from '../components/RightPanel';
import PuzzleCaptcha from '../components/PuzzleCaptcha'; 
import { AiOutlineArrowUp, AiOutlineArrowDown, AiFillFlag, AiOutlineClose, AiOutlineLogout } from 'react-icons/ai';
import { BsHeartbreakFill, BsToggleOn, BsToggleOff, BsPerson } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [videos, setVideos] = useState([]);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
  const [rightPanelOpen, setRightPanelOpen] = useState(false);
  const [autoScroll, setAutoScroll] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
        setIsDesktop(window.innerWidth > 1000);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    async function fetchPosts() {
      try {
          const response = await axios.get('/v1/posts');
          // If we have data, use it. If it's an empty array, it's just 0 videos.
          // Don't fallback to dummy data if the response was successful but empty.
          if (Array.isArray(response.data)) {
            setVideos(response.data);
            if (response.data.length > 0) {
               setSelectedVideo(response.data[0]);
            }
          }
      } catch (e) {
           console.error("Failed to fetch posts", e);
           // Only use fallback if the API fails completely (e.g. network error)
           // setVideos([]); 
      }
    }
    fetchPosts();
  }, []);

  const [initialPanelTab, setInitialPanelTab] = useState('Comments');

  const handleProfileClick = (video, tab) => {
      if(isDesktop) {
          if (tab === 'Share') {
             setShowShareModal(true);
             return;
          }
          if (tab === 'Bookmark') {
             setShowCollectionModal(true);
             return;
          }
          setSelectedVideo(video);
          setInitialPanelTab(tab || 'Comments');
          setRightPanelOpen(true);
      }
  };

  const [showGetApp, setShowGetApp] = useState(true);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [removedVideoId, setRemovedVideoId] = useState(null); 
  const [collectionName, setCollectionName] = useState('');
  
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const [selectedReportReason, setSelectedReportReason] = useState(null);

  const handleNotInterested = () => {
      setRemovedVideoId('current'); 
  };
  
  const handleReportSubmit = async () => {
      if (!selectedReportReason) return;
      if (!selectedVideo || !selectedVideo._id) {
          // Fallback if no specific video selected, report the first one or error
          alert("No video selected to report"); 
          return; 
      }

      try {
          await axios.post('/v1/reports', {
              postId: selectedVideo._id,
              reason: selectedReportReason
          });
          alert("Report submitted successfully against video " + selectedVideo._id); // Debug info
          setShowReportModal(false);
          setSelectedReportReason(null);
      } catch (error) {
          console.error("Report failed", error);
          alert("Failed to report video");
      }
  };
  
  const handleLogoutClick = () => {
      setShowProfileMenu(false);
      setShowCaptcha(true);
  };
  
  const handleCaptchaSuccess = () => {
      setShowCaptcha(false);
      localStorage.removeItem('user');
      navigate('/login');
  };

  const shareApps = [
      {name: 'Repost', color: '#ffd700'}, {name: 'Friends', color: '#ff0050'}, {name: 'Embed', color: '#25f4ee'}, 
      {name: 'WhatsApp', color: '#25d366'}, {name: 'Facebook', color: '#1877f2'}, {name: 'X', color: '#000000'},
      {name: 'Telegram', color: '#0088cc'}, {name: 'LinkedIn', color: '#0a66c2'}, {name: 'Reddit', color: '#ff4500'} 
  ];

  return (
    <div className="home" style={{display: 'flex', width: '100%', height: '100%'}}>
      {isDesktop && <LeftSidebar />}
      
      <div className="app__videos" style={isDesktop ? {alignItems: 'center', backgroundColor: 'black', flexDirection: 'column'} : {}}>
        
        <div style={{display: 'flex', width: '100%', height: '100%', justifyContent: 'center', position: 'relative'}}>
            
            {/* --- TOP RIGHT PROFILE ICON --- */}
            {isDesktop && (
                <div style={{position: 'absolute', top: 20, right: 30, zIndex: 110}}>
                    <div 
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        style={{
                            width: 32, height: 32, borderRadius: '50%', backgroundColor: '#333', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'
                        }}
                    >
                         <img 
                            src={JSON.parse(localStorage.getItem('user') || '{}').avatar || "https://i.pravatar.cc/150?u=dev"} 
                            alt="profile" 
                            style={{width: '100%', height: '100%', objectFit: 'cover'}} 
                         />
                    </div>
                    
                    {showProfileMenu && (
                        <div style={{
                            position: 'absolute', top: 40, right: 0, width: 150, 
                            backgroundColor: 'white', borderRadius: 8, padding: '5px 0',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.2)', zIndex: 120
                        }}>
                             <div 
                                onClick={() => navigate('/profile')}
                                style={{padding: '10px 15px', fontSize: 14, fontWeight: 600, color: '#161823', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10}}
                                className="hover-bg-gray"
                             >
                                <BsPerson size={18} /> View Profile
                             </div>
                             <div 
                                onClick={handleLogoutClick}
                                style={{padding: '10px 15px', fontSize: 14, fontWeight: 600, color: '#161823', cursor: 'pointer',  display: 'flex', alignItems: 'center', gap: 10, borderTop: '1px solid #f1f1f1'}}
                                className="hover-bg-gray"
                             >
                                <AiOutlineLogout size={18} /> Log out
                             </div>
                        </div>
                    )}
                </div>
            )}

            {isDesktop && (
                <div style={{
                    position: 'absolute', top: 30, left: rightPanelOpen ? 'calc(50% - 450px)' : 'calc(50% + 220px)', 
                    zIndex: 100, display: 'flex', flexDirection: 'column', gap: 10
                }}>
                    <div style={{
                        backgroundColor: 'rgba(30, 30, 30, 0.9)', padding: '10px', borderRadius: '8px',
                        display: 'flex', flexDirection: 'column', gap: '8px', width: '160px'
                    }}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'white', cursor: 'pointer'}} onClick={() => setAutoScroll(!autoScroll)}>
                                <span><AiOutlineArrowUp/> Auto scroll</span>
                                {autoScroll ? <BsToggleOn color="#fe2c55" size={20}/> : <BsToggleOff color="#888" size={20}/>}
                            </div>
                            <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: '13px', color: 'white', cursor: 'pointer'}} onClick={handleNotInterested}>
                                <BsHeartbreakFill /> Not interested
                            </div>
                            <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: '13px', color: 'white', cursor: 'pointer'}} onClick={() => setShowReportModal(true)}>
                                <AiFillFlag /> Report
                            </div>
                    </div>
                </div>
            )}

            <div className='desktop-video-container' style={isDesktop ? { width: '400px', height: '90%', marginTop: '20px', borderRadius: '10px', overflowY: 'scroll', scrollSnapType: 'y mandatory', scrollbarWidth: 'none', position: 'relative' } : { width: '100%', height: '100%' }}>
                
                {remainingVideoOverlay()}
                
                {videos.map((video) => (
                    <Video
                        key={video._id}
                        id={video._id}
                        url={video.videoUrl || video.url} // robust fallback
                        channel={video.user?.username || video.channel || 'user'}
                        avatar={video.user?.avatar}
                        description={video.description}
                        song={video.song}
                        likes={(video.likes || []).length}
                        shares={video.sharesCount || video.shares || 0}
                        messages={(video.messages || []).length || video.commentsCount || 0}
                        onProfileClick={(tab) => handleProfileClick(video, tab)}
                    />
                ))}
            </div>

            {isDesktop && rightPanelOpen && (
                <RightPanel video={selectedVideo || {}} initialTab={initialPanelTab} onClose={() => setRightPanelOpen(false)} />
            )}
        </div>

        {renderModals()}
      </div>
    </div>
  );

  function remainingVideoOverlay() {
      if(!removedVideoId) return null;
      return (
        <div style={{
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            backgroundColor: 'rgba(18, 18, 18, 0.95)', zIndex: 50,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white'
        }}>
            <div style={{backgroundColor: '#333', padding: '15px', borderRadius: '8px', display: 'flex', gap: 10, alignItems: 'center'}}>
                <span>We have removed this video from your feed</span>
                <span style={{cursor: 'pointer', fontWeight: 'bold', color: '#fe2c55'}} onClick={() => setRemovedVideoId(null)}>Undo</span>
            </div>
        </div>
      );
  }

  function renderModals() {
      return (
          <>
            {showCaptcha && (
                <PuzzleCaptcha onVerify={handleCaptchaSuccess} onClose={() => setShowCaptcha(false)} />
            )}

            {showReportModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1100,
                    display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <div style={{
                        width: 400, backgroundColor: 'white', borderRadius: 8, padding: 20, position: 'relative', color: '#161823'
                    }}>
                         <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20}}>
                             <h3 style={{margin: 0, fontSize: 18}}>Report</h3>
                             <AiOutlineClose style={{cursor: 'pointer'}} onClick={() => setShowReportModal(false)} />
                         </div>
                         <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                             <p style={{fontSize: 16, fontWeight: 600}}>Please select a reason</p>
                             {['Violence', 'Hate speech', 'Harassment', 'False information', 'Spam'].map(reason => (
                                 <div 
                                    key={reason} 
                                    style={{
                                        padding: '10px', 
                                        borderBottom: '1px solid #eee', 
                                        cursor: 'pointer',
                                        backgroundColor: selectedReportReason === reason ? '#f1f1f2' : 'white',
                                        color: selectedReportReason === reason ? '#fe2c55' : 'inherit' 
                                    }}
                                    onClick={() => setSelectedReportReason(reason)}
                                 >
                                     {reason}
                                 </div>
                             ))}
                         </div>
                         <button 
                            onClick={handleReportSubmit}
                            style={{marginTop: 20, width: '100%', padding: 12, backgroundColor: '#fe2c55', color: 'white', border: 'none', borderRadius: 4, fontWeight: 600, cursor: 'pointer', opacity: selectedReportReason ? 1 : 0.5}}
                            disabled={!selectedReportReason}
                         >
                             Submit
                         </button>
                    </div>
                </div>
            )}

            {showShareModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <div style={{
                        width: '500px', backgroundColor: '#1e1e1e', borderRadius: '10px', color: 'white', overflow: 'hidden'
                    }}>
                        <div style={{display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #333', alignItems: 'center'}}>
                            <span style={{fontWeight: 700, fontSize: '18px'}}>Share to</span>
                            <div style={{cursor: 'pointer'}} onClick={() => setShowShareModal(false)}><AiOutlineClose size={24}/></div>
                        </div>
                        <div style={{padding: '20px'}}>
                             <div style={{display: 'flex', gap: 15, overflowX: 'auto', paddingBottom: 15, scrollbarWidth: 'none'}}>
                                 {shareApps.map((app, idx) => (
                                     <div key={idx} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, minWidth: 60, cursor: 'pointer'}}>
                                         <div style={{width: 50, height: 50, borderRadius: '50%', backgroundColor: app.color, display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: 18, fontWeight: 'bold'}}>
                                             {app.name[0]}
                                         </div>
                                         <span style={{fontSize: 12, whiteSpace: 'nowrap'}}>{app.name}</span>
                                     </div>
                                 ))}
                             </div>
                        </div>
                    </div>
                </div>
            )}
            
            {showCollectionModal && (
                 <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <div style={{width: '400px', backgroundColor: '#1e1e1e', borderRadius: '10px', color: 'white', overflow: 'hidden', padding: 20}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 20, alignItems: 'center'}}>
                             <span style={{fontWeight: 700, fontSize: '18px'}}>New collection</span>
                             <div style={{cursor: 'pointer'}} onClick={() => setShowCollectionModal(false)}><AiOutlineClose size={24}/></div>
                        </div>
                        <input type="text" placeholder="Collection Name" style={{width: '100%', padding: 10, marginBottom: 20}} />
                        <button style={{width: '100%', padding: 10, backgroundColor: '#fe2c55', color: 'white'}} onClick={() => setShowCollectionModal(false)}>Save</button>
                    </div>
                </div>
            )}
          </>
      );
  }
}

export default Home;
