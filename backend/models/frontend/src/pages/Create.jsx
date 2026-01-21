import React, { useState, useRef, useEffect } from 'react';
import './Create.css';
import { AiOutlineClose, AiOutlineThunderbolt, AiOutlineReload, AiOutlineCheck, AiOutlineCloudUpload } from "react-icons/ai";
import { BsClock, BsMusicNoteBeamed } from "react-icons/bs";
import { IoImageOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import axios from '../axios';
import LeftSidebar from '../components/LeftSidebar';

function Create() {
  const navigate = useNavigate();
  const [step, setStep] = useState('camera'); // camera, preview, details
  const [videoFile, setVideoFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [privacy, setPrivacy] = useState("Everyone");
  const [isRecording, setIsRecording] = useState(false);
  const videoRef = useRef(null);
  const previewRef = useRef(null);
  const fileInputRef = useRef(null);
  
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 1000);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Initialize Camera (Only for Mobile)
  useEffect(() => {
    if (step === 'camera' && !isDesktop) {
        const startCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access denied:", err);
            }
        };
        startCamera();
    }
  }, [step, isDesktop]);

  const handleRecord = () => {
    setIsRecording(!isRecording);
    if (isRecording) {
        alert("Camera recording is visual-only in this demo. Please use the Upload button!");
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
        setVideoFile(file);
        setStep('edit');
    }
  };

  const handlePost = async () => {
    if (!videoFile && !isDesktop) return; // In mobile flow require file
    // For desktop we might mock it if they didn't select one, or require it. 
    // Let's require it for realism but allow mock for demo resilience
    
    const newPost = {
        url: videoFile ? URL.createObjectURL(videoFile) : "https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4",
        channel: "vanda_dev",
        description: caption,
        song: "Original Sound",
        likes: [],
        shares: 0,
        messages: []
    };

    try {
        await axios.post('/v1/posts', newPost);
        navigate('/');
    } catch (err) {
        console.error("Post failed", err);
        alert("Failed to post video");
    }
  };

  // --- DESKTOP RENDER ---
  if (isDesktop) {
      return (
          <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100vh', backgroundColor: '#121212'}}>
            <LeftSidebar />
            <div style={{flex: 1, height: '100%', overflowY: 'auto', backgroundColor: '#f8f8f8', color: '#161823', padding: '40px'}}>
                <div style={{maxWidth: '1100px', margin: '0 auto'}}>
                    <h1 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '8px'}}>Upload video</h1>
                    <p style={{fontSize: '16px', color: '#888', marginBottom: '32px'}}>Post a video to your account</p>
                    
                    <div style={{display: 'flex', gap: '40px'}}>
                        {/* Left: Upload Box */}
                        <div 
                            style={{
                                width: '260px', height: '460px', 
                                border: '2px dashed #d0d0d5', 
                                borderRadius: '8px', 
                                display: 'flex', flexDirection: 'column', 
                                justifyContent: 'center', alignItems: 'center', 
                                cursor: 'pointer',
                                backgroundColor: 'white',
                                textAlign: 'center',
                                padding: '20px',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                            }}
                            onClick={() => fileInputRef.current.click()}
                        >
                            <AiOutlineCloudUpload size={40} color="#b0b0b0" style={{marginBottom: 20}} />
                            <div style={{fontSize: '18px', fontWeight: 'bold', marginBottom: '10px'}}>Select video to upload</div>
                            <div style={{fontSize: '14px', color: '#757575', marginBottom: '24px', lineHeight: '1.5'}}>
                                Or drag and drop a file <br/>
                                <br/>
                                <span style={{color: '#888', fontSize: '13px'}}>
                                    MP4 or WebM <br/>
                                    720x1280 or higher <br/>
                                    Up to 30 minutes <br/>
                                    Less than 2 GB
                                </span>
                            </div>
                            <button style={{
                                backgroundColor: '#fe2c55', color: 'white', padding: '10px 48px', 
                                border: 'none', borderRadius: '2px', fontWeight: 'bold', fontSize: '16px', cursor: 'pointer'
                            }}>Select file</button>
                            <input 
                                type="file" 
                                accept="video/*" 
                                ref={fileInputRef} 
                                style={{display: 'none'}} 
                                onChange={(e) => {
                                    handleFileChange(e);
                                    alert(`Selected: ${e.target.files[0].name}`);
                                }}
                            />
                        </div>

                        {/* Right: Form */}
                        <div style={{flex: 1}}>
                            <div style={{marginBottom: '24px'}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                    <label style={{fontSize: '16px', fontWeight: 'bold'}}>Caption</label>
                                    <span style={{fontSize: '12px', color: '#888'}}>{caption.length} / 2200</span>
                                </div>
                                <div style={{position: 'relative', border: '1px solid #d0d0d5', borderRadius: '4px', backgroundColor: 'white'}}>
                                    <input 
                                        type="text" 
                                        style={{width: '100%', padding: '12px', paddingRight: '40px', background: 'transparent', border: 'none', color: '#161823', outline: 'none', fontSize: '15px'}} 
                                        value={caption}
                                        onChange={(e) => setCaption(e.target.value)}
                                        placeholder="Add a caption..."
                                    />
                                    <div style={{display: 'flex', gap: 10, position: 'absolute', right: 12, top: 12}}>
                                        <span style={{fontSize: '18px', color: '#888', cursor: 'pointer', fontWeight: '600'}}>@</span>
                                        <span style={{fontSize: '18px', color: '#888', cursor: 'pointer', fontWeight: '600'}}>#</span>
                                    </div>
                                </div>
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{fontSize: '16px', fontWeight: 'bold', display: 'block', marginBottom: '8px'}}>Cover</label>
                                <div style={{width: '100%', height: '168px', border: '1px solid #d0d0d5', backgroundColor: 'white', borderRadius: '4px', padding: '6px'}}>
                                     <div style={{width: '90px', height: '100%', backgroundColor: '#f1f1f2', borderRadius: 2}}></div>
                                </div>
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{fontSize: '16px', fontWeight: 'bold', display: 'block', marginBottom: '15px'}}>Who can watch this video</label>
                                <div style={{display: 'flex', gap: 24}}>
                                    {['Everyone', 'Friends', 'Private'].map(option => (
                                        <div key={option} 
                                            style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}
                                            onClick={() => setPrivacy(option)}
                                        >
                                            <div style={{width: 18, height: 18, borderRadius: '50%', border: '1.5px solid #d0d0d5', padding: 2, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                                {privacy === option && <div style={{width: '100%', height: '100%', backgroundColor: '#fe2c55', borderRadius: '50%'}}></div>}
                                            </div>
                                            <span style={{fontSize: 16, fontWeight: '400', color: '#161823'}}>{option}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{marginBottom: '32px'}}>
                                <label style={{fontSize: '16px', fontWeight: 'bold', display: 'block', marginBottom: '15px'}}>Allow users to:</label>
                                <div style={{display: 'flex', gap: 24}}>
                                    {['Comment', 'Duet', 'Stitch'].map(opt => (
                                        <div key={opt} style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}>
                                            <div style={{
                                                width: 18, height: 18, border: '1.5px solid #fe2c55', backgroundColor: '#fe2c55', 
                                                display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 2
                                            }}>
                                                <AiOutlineCheck size={12} color="white" />
                                            </div>
                                            <span style={{fontSize: 16, fontWeight: '400', color: '#161823'}}>{opt}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{display: 'flex', gap: 16, marginTop: 40}}>
                                <button style={{
                                    width: '164px', height: '48px', border: '1px solid #d0d0d5', backgroundColor: 'white', color: '#161823', 
                                    fontWeight: '600', borderRadius: '4px', cursor: 'pointer', fontSize: '16px'
                                }} onClick={() => navigate('/')}>Discard</button>
                                <button style={{
                                    width: '164px', height: '48px', border: 'none', backgroundColor: videoFile || !videoFile ? '#fe2c55' : '#e3e3e4', color: 'white', 
                                    fontWeight: '600', borderRadius: '4px', cursor: 'pointer', fontSize: '16px',
                                    opacity: videoFile ? 1 : 1 // Keeping it active for demo
                                }} onClick={handlePost}>Post</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
      );
  }

  // --- MOBILE RENDER (Existing Flow) ---
  return (
    <div className="create">
      {/* --- Step 1: Camera --- */}
      {step === 'camera' && (
        <>
            <div className="create__topControls">
                <AiOutlineClose size={24} onClick={() => navigate('/')} style={{cursor:'pointer'}} />
                <div className="create__soundBadge" onClick={() => navigate('/sounds')}>
                    <BsMusicNoteBeamed /> Add sound
                </div>
                <div style={{width: 24}}></div> {/* Spacer */}
            </div>

            <div className="create__sideControls">
                <div className="create__controlItem"><AiOutlineReload className="create__controlIcon" />Flip</div>
                <div className="create__controlItem"><AiOutlineThunderbolt className="create__controlIcon" />Flash</div>
                <div className="create__controlItem"><BsClock className="create__controlIcon" />Timer</div>
            </div>

            <div className="create__camera">
                <video ref={videoRef} className="create__videoPreview" autoPlay muted playsInline />
            </div>

            {/* Simple Tab Switcher (Camera | Live) */}
            <div style={{position:'absolute', bottom: 100, width: '100%', display:'flex', justifyContent:'center', gap: 20, zIndex: 5, color: 'white', fontWeight: 600, textShadow: '1px 1px 2px black'}}>
                <span className="create__tab active">Camera</span>
                <span className="create__tab" style={{opacity: 0.6}} onClick={() => navigate('/live')}>Live</span>
            </div>

            <div className="create__bottomControls">
                <div className="create__galleryUpload" onClick={handleUploadClick}>
                    <div className="create__galleryIcon">
                        <IoImageOutline size={20} color="white" />
                    </div>
                    Upload
                </div>
                <input 
                    type="file" 
                    accept="video/*" 
                    className="create__uploadInput" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                />

                <div 
                    className={`create__recordBtn ${isRecording ? 'recording' : ''}`}
                    onClick={handleRecord}
                >
                    <div className="create__recordBtnInner"></div>
                </div>

                <div style={{width: 40}}></div> {/* Spacer for symmetry */}
            </div>
        </>
      )}

      {/* --- Step 2: Edit (Video Editing Hub) --- */}
      {step === 'edit' && videoFile && (
        <div className="create__preview">
            <video 
                src={URL.createObjectURL(videoFile)} 
                className="create__previewVideo" 
                controls={false}
                autoPlay 
                loop 
            />
            
            <div className="create__topControls">
                 <AiOutlineClose size={24} onClick={() => setStep('camera')} style={{cursor:'pointer', textShadow:'1px 1px 2px black'}} />
                 <button className="create__nextBtn" style={{position:'static', marginLeft:'auto'}} onClick={() => setStep('details')}>Next</button>
            </div>

            <div className="create__editToolbar">
                 <div className="create__editTool"><span className="create__editIcon">🎨</span>Filters</div>
                 <div className="create__editTool"><span className="create__editIcon">✨</span>Effects</div>
                 <div className="create__editTool"><span className="create__editIcon">🅰️</span>Text</div>
                 <div className="create__editTool"><span className="create__editIcon">😊</span>Stickers</div>
                 <div className="create__editTool"><span className="create__editIcon">⏩</span>Speed</div>
                 <div className="create__editTool"><span className="create__editIcon">✂️</span>Trim</div>
                 <div className="create__editTool"><span className="create__editIcon">🔀</span>Trans.</div>
            </div>
        </div>
      )}

      {/* --- Step 4: Post Details --- */ }
      {step === 'details' && (
        <div className="create__details">
             <div className="create__detailsHeader">
                 <AiOutlineClose size={20} onClick={() => setStep('preview')} />
                 <span style={{fontWeight:600}}>Post</span>
                 <div style={{width:20}}></div>
             </div>

             <div className="create__detailsRow">
                 <textarea 
                    className="create__captionInput" 
                    placeholder="Describe your post, add hashtags, or mention creators..."
                    rows={4}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                 />
                 <video 
                    src={videoFile ? URL.createObjectURL(videoFile) : ""} 
                    className="create__detailsThumbnail"
                    muted
                 />
             </div>
             
             <div className="create__detailsRow" style={{justifyContent: 'space-between', fontSize: '14px'}}>
                 <span>Who can watch this video</span>
                 <span style={{color: '#888'}}>Everyone &gt;</span>
             </div>

             <button className="create__postBtn" onClick={handlePost}>Post</button>
        </div>
      )}
    </div>
  );
}

export default Create;
