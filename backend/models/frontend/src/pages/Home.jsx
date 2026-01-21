import React, { useState, useEffect } from 'react';
import '../App.css';
import Video from '../components/Video';
import axios from '../axios';
import LeftSidebar from '../components/LeftSidebar';
import RightPanel from '../components/RightPanel';
import { AiOutlineArrowUp, AiOutlineArrowDown, AiFillFlag, AiOutlineClose } from 'react-icons/ai';
import { BsHeartbreakFill, BsToggleOn, BsToggleOff } from 'react-icons/bs';

function Home() {
    const [videos, setVideos] = useState([]);
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [rightPanelOpen, setRightPanelOpen] = useState(false);
    const [autoScroll, setAutoScroll] = useState(false);
    const [selectedVideo, setSelectedVideo] = useState(null);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth > 1000);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    //   useEffect(() => {
    //     async function fetchPosts() {
    //       const response = await axios.get('/v1/posts');
    //       setVideos(response.data);
    //       if(response.data.length > 0) setSelectedVideo(response.data[0]);
    //     }
    //     fetchPosts();
    //   }, []);

    useEffect(() => {
        async function fetchPosts() {
            try {
                console.log("FETCHING POSTS...");
                const response = await axios.get('/v1/posts');
                console.log("API RESPONSE:", response.data);
                setVideos(response.data);
                if (response.data.length > 0) {
                    setSelectedVideo(response.data[0]);
                }
            } catch (error) {
                console.error("API ERROR:", error);
            }
        }

        fetchPosts();
    }, []);


    const [initialPanelTab, setInitialPanelTab] = useState('Comments');

    const handleProfileClick = (video, tab) => {
        if (isDesktop) {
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
    const [removedVideoId, setRemovedVideoId] = useState(null); // Track removed video for this session
    const [collectionName, setCollectionName] = useState('');

    const handleNotInterested = () => {
        setRemovedVideoId('current');
    };

    return (
        <div className="home" style={{ display: 'flex', width: '100%', height: '100%' }}>
            {isDesktop && <LeftSidebar />}

            <div className="app__videos" style={isDesktop ? { alignItems: 'center', backgroundColor: 'black', flexDirection: 'column' } : {}}>

                {/* Main Content Area: Split if Right Panel is Open */}
                <div style={{ display: 'flex', width: '100%', height: '100%', justifyContent: 'center', position: 'relative' }}>

                    {/* Desktop Top Right Overlay Menu */}
                    {isDesktop && (
                        <div style={{
                            position: 'absolute', top: 30, left: rightPanelOpen ? 'calc(50% - 450px)' : 'calc(50% + 220px)', // Shift to left of video if panel is open
                            zIndex: 100, display: 'flex', flexDirection: 'column', gap: 10
                        }}>
                            <div style={{
                                backgroundColor: 'rgba(30, 30, 30, 0.9)', padding: '10px', borderRadius: '8px',
                                display: 'flex', flexDirection: 'column', gap: '8px', width: '160px'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: 'white', cursor: 'pointer' }} onClick={() => setAutoScroll(!autoScroll)}>
                                    <span><AiOutlineArrowUp /> Auto scroll</span>
                                    {autoScroll ? <BsToggleOn color="#fe2c55" size={20} /> : <BsToggleOff color="#888" size={20} />}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '13px', color: 'white', cursor: 'pointer' }} onClick={handleNotInterested}>
                                    <BsHeartbreakFill /> Not interested
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '13px', color: 'white', cursor: 'pointer' }} onClick={() => setShowReportModal(true)}>
                                    <AiFillFlag /> Report
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Video Feed Container */}
                    <div className='desktop-video-container' style={isDesktop ? { width: '400px', height: '90%', marginTop: '20px', borderRadius: '10px', overflowY: 'scroll', scrollSnapType: 'y mandatory', scrollbarWidth: 'none', position: 'relative' } : { width: '100%', height: '100%' }}>

                        {/* Not Interested Overlay */}
                        {removedVideoId && (
                            <div style={{
                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                backgroundColor: 'rgba(18, 18, 18, 0.95)', zIndex: 50,
                                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'white'
                            }}>
                                <div style={{ backgroundColor: '#333', padding: '15px', borderRadius: '8px', display: 'flex', gap: 10, alignItems: 'center' }}>
                                    <span>We have removed this video from your feed</span>
                                    <span style={{ cursor: 'pointer', fontWeight: 'bold', color: '#fe2c55' }} onClick={() => setRemovedVideoId(null)}>Undo</span>
                                </div>
                            </div>
                        )}

                     {videos.map((video) => (
                         <Video
                             key={video._id}
                             url={video.videoUrl}                  
                             channel={video.user?.username || ''}  
                             description={video.description}
                             song={video.song}
                             likes={video.likes?.length || 0}
                             shares={0}                             
                             messages={video.messages?.length || 0}
                             onProfileClick={(tab) => handleProfileClick(video, tab)}
                         />
                     ))}


                    </div>

                    {/* Right Panel (Profile & Comments) */}
                    {isDesktop && rightPanelOpen && (
                        <RightPanel video={selectedVideo || {}} initialTab={initialPanelTab} onClose={() => setRightPanelOpen(false)} />
                    )}
                </div>

                {/* Share Modal */}
                {showShareModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                        <div style={{
                            width: '500px', backgroundColor: '#1e1e1e', borderRadius: '10px', color: 'white', overflow: 'hidden'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', borderBottom: '1px solid #333', alignItems: 'center' }}>
                                <span style={{ fontWeight: 700, fontSize: '18px' }}>Share to</span>
                                <div style={{ cursor: 'pointer' }} onClick={() => setShowShareModal(false)}><AiOutlineClose size={24} /></div>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{ display: 'flex', gap: 15, overflowX: 'auto', paddingBottom: 15 }}>
                                    {[
                                        { name: 'Repost', color: '#ffd700' }, { name: 'Friends', color: '#ff0050' }, { name: 'Embed', color: '#25f4ee' },
                                        { name: 'WhatsApp', color: '#25d366' }, { name: 'Facebook', color: '#1877f2' }, { name: 'X', color: '#000000' },
                                        { name: 'Telegram', color: '#0088cc' }, { name: 'LinkedIn', color: '#0a66c2' }, { name: 'Reddit', color: '#ff4500' }
                                    ].map((app, idx) => (
                                        <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, minWidth: 60, cursor: 'pointer' }}>
                                            <div style={{ width: 50, height: 50, borderRadius: '50%', backgroundColor: app.color, display: 'flex', justifyContent: 'center', alignItems: 'center', color: 'white', fontSize: 18, fontWeight: 'bold' }}>
                                                {app.name[0]}
                                            </div>
                                            <span style={{ fontSize: 12 }}>{app.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Collection Modal */}
                {showCollectionModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                        backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                        display: 'flex', justifyContent: 'center', alignItems: 'center'
                    }}>
                        <div style={{
                            width: '400px', backgroundColor: '#1e1e1e', borderRadius: '10px', color: 'white', overflow: 'hidden', padding: 20
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, alignItems: 'center' }}>
                                <span style={{ fontWeight: 700, fontSize: '18px' }}>New collection</span>
                                <div style={{ cursor: 'pointer' }} onClick={() => setShowCollectionModal(false)}><AiOutlineClose size={24} /></div>
                            </div>
                            <div style={{ marginTop: 10 }}>
                                <div style={{ marginBottom: 5, fontSize: 14 }}>Name (0/30)</div>
                                <input
                                    type="text"
                                    placeholder="Enter collection name"
                                    value={collectionName}
                                    onChange={(e) => setCollectionName(e.target.value)}
                                    style={{ width: '100%', padding: '10px', borderRadius: 8, border: '1px solid #444', backgroundColor: '#333', color: 'white', marginBottom: 20 }}
                                />

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                    <div style={{ fontSize: 14 }}>Make public</div>
                                    <BsToggleOff size={24} color="#888" style={{ cursor: 'pointer' }} />
                                </div>

                                <button style={{ width: '100%', padding: 12, borderRadius: 4, border: 'none', backgroundColor: '#fe2c55', color: 'white', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => { alert('Collection created'); setShowCollectionModal(false); }}>
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Floating "Get App" Button for Desktop */}
                {isDesktop && showGetApp && (
                    <>
                        <div style={{
                            position: 'absolute', bottom: 30, right: 30,
                            backgroundColor: '#222', padding: '10px 20px',
                            borderRadius: '8px', color: 'white', fontWeight: 600,
                            display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', zIndex: 50
                        }}>
                            <span>📱 Get Seezitt App</span>
                            <span onClick={(e) => { e.stopPropagation(); setShowGetApp(false) }} style={{ fontSize: 12, color: '#888' }}>✕</span>
                        </div>
                    </>
                )}

                {isDesktop && (
                    <div style={{
                        position: 'absolute', top: '50%', right: '20px', transform: 'translateY(-50%)',
                        display: 'flex', flexDirection: 'column', gap: '15px'
                    }}>
                        <div
                            onClick={() => {
                                const container = document.querySelector('.desktop-video-container');
                                if (container) container.scrollBy({ top: -container.clientHeight, behavior: 'smooth' });
                            }}
                            style={{
                                width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#333',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'
                            }}
                        >
                            <span style={{ color: 'white', fontSize: '20px' }}>↑</span>
                        </div>
                        <div
                            onClick={() => {
                                const container = document.querySelector('.desktop-video-container');
                                if (container) container.scrollBy({ top: container.clientHeight, behavior: 'smooth' });
                            }}
                            style={{
                                width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#333',
                                display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer'
                            }}
                        >
                            <span style={{ color: 'white', fontSize: '20px' }}>↓</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;

