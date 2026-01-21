import React, { useState, useRef, useEffect } from 'react';
import './Create.css';
import { AiOutlineClose, AiOutlineThunderbolt, AiOutlineReload, AiOutlineCheck, AiOutlineCloudUpload, AiOutlineEdit, AiOutlineDelete } from "react-icons/ai";
import { BsClock, BsMusicNoteBeamed } from "react-icons/bs";
import { IoImageOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import axios from '../axios';
import LeftSidebar from '../components/LeftSidebar';
import VideoEditorModal from '../components/VideoEditorModal';

function Create() {
  const navigate = useNavigate();
  const [step, setStep] = useState('camera'); // camera, preview, details
  const [videoFile, setVideoFile] = useState(null);
  const [caption, setCaption] = useState("");
  const [song, setSong] = useState("");
  const [coverFile, setCoverFile] = useState(null);
  
  // Editor State
  const [showEditor, setShowEditor] = useState(false);
  const [videoFilter, setVideoFilter] = useState('none');

  const [privacy, setPrivacy] = useState("Everyone");
  const [permissions, setPermissions] = useState({
     allowComments: true,
     allowDuet: true,
     allowStitch: true
  });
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

  const handlePermissionToggle = (key) => {
      setPermissions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePost = async () => {
    if (!videoFile && !isDesktop) return; 
    
    // Convert to Base64 to ensure persistence across sessions in this demo environment
    // Note: In a real production app, you would upload the FILE to a cloud storage (S3/Cloudinary) 
    // and send the URL. Base64 is only for this local demo to enable "persistence".
    
    let videoData = "https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4";
    
    // Process Video
    if (videoFile) {
        if (videoFile.size > 50 * 1024 * 1024) { // Increased to 50MB for demo
            alert("For this demo, please upload a small video (< 50MB).");
            return;
        }
        
        try {
            videoData = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(videoFile);
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
            });
        } catch (e) {
            console.error("Base64 conversion failed", e);
            alert("Failed to process video file.");
            return;
        }
    }

    // Process Cover
    let coverData = "";
    if (coverFile) {
        try {
            coverData = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(coverFile);
                reader.onload = () => resolve(reader.result);
                reader.onerror = error => reject(error);
            });
        } catch (e) {
            console.error("Cover processing failed", e);
        }
    }

    const newPost = {
        url: videoData,
        thumbnailUrl: coverData,
        description: caption,
        song: song || "Original Sound",
        privacy: privacy,
        permissions: permissions,
        // In real app, we'd pass the filter settings too to process on backend
    };

    try {
        await axios.post('/v1/posts', newPost);
        navigate('/');
    } catch (err) {
        console.error("Post failed", err);
        alert("Failed to post video");
    }
  };

  const handleEditorSave = (filter) => {
      setVideoFilter(filter);
  };

  // --- DESKTOP RENDER ---
  if (isDesktop) {
      return (
          <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100vh', backgroundColor: '#121212'}}>
            <LeftSidebar />
            
            {/* Video Editor Modal */}
            <VideoEditorModal 
                isOpen={showEditor}
                onClose={() => setShowEditor(false)}
                videoFile={videoFile}
                initialFilter={videoFilter}
                onSave={handleEditorSave}
            />

            <div style={{flex: 1, height: '100%', overflowY: 'auto', backgroundColor: '#f8f8f8', color: '#161823', padding: '40px 40px 120px 40px'}}>
                <div style={{maxWidth: '1100px', margin: '0 auto'}}>
                    <h1 style={{fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#161823'}}>Upload video</h1>
                    <p style={{fontSize: '18px', color: '#888', marginBottom: '32px', fontWeight: '400'}}>Post a video to your account</p>
                    
                    <div style={{display: 'flex', gap: '50px'}}>
                        {/* Left: Upload Box or Preview */}
                        <div style={{width: '260px', flexShrink: 0}}>
                            {!videoFile ? (
                                <div 
                                    style={{
                                        width: '100%', height: '458px', 
                                        border: '2px dashed #e3e3e4', 
                                        borderRadius: '8px', 
                                        display: 'flex', flexDirection: 'column', 
                                        justifyContent: 'center', alignItems: 'center', 
                                        cursor: 'pointer',
                                        backgroundColor: '#fff',
                                        textAlign: 'center',
                                        padding: '40px 20px',
                                        transition: 'background 0.2s, border 0.2s',
                                        boxSizing: 'border-box'
                                    }}
                                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8f8f8'; e.currentTarget.style.borderColor='#d0d0d5'; }}
                                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fff'; e.currentTarget.style.borderColor='#e3e3e4'; }}
                                    onClick={() => fileInputRef.current.click()}
                                >
                                    <AiOutlineCloudUpload size={40} color="#b0b0b0" style={{marginBottom: 20}} />
                                    <div style={{fontSize: '18px', fontWeight: '700', marginBottom: '12px', color:'#161823'}}>Select video to upload</div>
                                    <div style={{fontSize: '14px', color: '#757575', marginBottom: '32px', lineHeight: '1.6'}}>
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
                                        backgroundColor: '#FE2C55', color: 'white', 
                                        padding: '0 48px', height: '36px',
                                        border: 'none', borderRadius: '2px', 
                                        fontWeight: '600', fontSize: '15px', 
                                        cursor: 'pointer', fontFamily:'inherit'
                                    }}>Select file</button>
                                </div>
                            ) : (
                                <div style={{width: '100%', display:'flex', flexDirection:'column', gap: 15}}>
                                    <div style={{
                                        width: '100%', height: '460px', 
                                        backgroundColor: 'black', 
                                        borderRadius: '8px', 
                                        overflow: 'hidden',
                                        position: 'relative',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                    }}>
                                        <video 
                                            src={URL.createObjectURL(videoFile)} 
                                            style={{
                                                width: '100%', height: '100%', objectFit: 'contain',
                                                filter: videoFilter
                                            }}
                                            controls
                                            autoPlay
                                            loop
                                            muted
                                        />
                                    </div>
                                    
                                    <div style={{display: 'flex', justifyContent: 'space-between', gap: 10}}>
                                        <button 
                                            onClick={() => setShowEditor(true)}
                                            style={{
                                                flex: 1, padding: '10px', backgroundColor: 'white', border: '1px solid #d0d0d5',
                                                borderRadius: 4, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                                            }}
                                        >
                                            <AiOutlineEdit /> Edit Video
                                        </button>
                                        <button 
                                            onClick={() => { setVideoFile(null); setVideoFilter('none'); }}
                                            style={{
                                                flex: 1, padding: '10px', backgroundColor: 'white', border: '1px solid #d0d0d5',
                                                borderRadius: 4, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: '#FE2C55'
                                            }}
                                        >
                                            <AiOutlineDelete /> Change
                                        </button>
                                    </div>
                                </div>
                            )}

                            <input 
                                type="file" 
                                accept="video/*" 
                                ref={fileInputRef} 
                                style={{display: 'none'}} 
                                onChange={(e) => {
                                    handleFileChange(e);
                                }}
                            />
                        </div>

                        {/* Right: Form */}
                        <div style={{flex: 1, paddingTop: 10}}>
                            <div style={{marginBottom: '24px'}}>
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                    <label style={{fontSize: '16px', fontWeight: '600'}}>Caption</label>
                                    <span style={{fontSize: '12px', color: '#888'}}>{caption.length} / 2200</span>
                                </div>
                                <div style={{position: 'relative', border: '1px solid #e3e3e4', borderRadius: '4px', backgroundColor: '#fff', transition: 'border 0.2s'}}>
                                    <input 
                                        type="text" 
                                        style={{
                                            width: '100%', padding: '12px 14px', paddingRight: '40px', 
                                            background: 'transparent', border: 'none', color: '#161823', 
                                            outline: 'none', fontSize: '15px', fontFamily:'inherit'
                                        }} 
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
                                <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '8px'}}>
                                    <label style={{fontSize: '16px', fontWeight: '600'}}>Music</label>
                                </div>
                                <div style={{position: 'relative', border: '1px solid #e3e3e4', borderRadius: '4px', backgroundColor: '#fff', display: 'flex', alignItems: 'center'}}>
                                    <input 
                                        type="text" 
                                        style={{
                                            flex: 1, padding: '12px 14px', paddingRight: '40px', 
                                            background: 'transparent', border: 'none', color: '#161823', 
                                            outline: 'none', fontSize: '15px', fontFamily:'inherit'
                                        }} 
                                        value={song}
                                        onChange={(e) => setSong(e.target.value)}
                                        placeholder="Original Sound or Select File"
                                    />
                                    <div 
                                        style={{display: 'flex', gap: 10, paddingRight: 12, cursor: 'pointer'}} 
                                        onClick={() => document.getElementById('music-upload-input').click()}
                                        title="Upload local music"
                                    >
                                        <BsMusicNoteBeamed size={18} color="#fe2c55" />
                                    </div>
                                    <input 
                                        id="music-upload-input"
                                        type="file" 
                                        accept="audio/*" 
                                        style={{display: 'none'}} 
                                        onChange={(e) => {
                                            if(e.target.files[0]) {
                                                setSong(e.target.files[0].name.replace(/\.[^/.]+$/, "")); 
                                                // Remove extension for cleaner look
                                            }
                                        }}
                                    />
                                </div>
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{fontSize: '16px', fontWeight: '600', display: 'block', marginBottom: '8px'}}>Cover</label>
                                <div style={{
                                    width: '100%', height: '168px', border: '1px solid #e3e3e4', backgroundColor: '#fff', 
                                    borderRadius: '4px', padding: '6px', display: 'flex', gap: '20px', alignItems: 'center'
                                }}>
                                     {/* Preview */}
                                     <div 
                                        style={{
                                            width: '90px', height: '100%', backgroundColor: '#f1f1f2', borderRadius: 2, 
                                            overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center',
                                            cursor: 'pointer', border: '1px dashed #ccc', position: 'relative'
                                        }}
                                        onClick={() => document.getElementById('cover-upload').click()}
                                     >
                                        {coverFile ? (
                                            <img src={URL.createObjectURL(coverFile)} alt="Cover" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                                        ) : (
                                            <span style={{fontSize: '11px', color: '#888', textAlign: 'center', padding: 5}}>Upload Cover</span>
                                        )}
                                     </div>

                                     {/* Descriptor / Button */}
                                     <div style={{display: 'flex', flexDirection: 'column'}}>
                                         <p style={{fontSize: '14px', color: '#161823', marginBottom: '8px', fontWeight: 500}}>Custom Thumbnail</p>
                                         <p style={{fontSize: '12px', color: '#888', marginBottom: '16px'}}>Select an image to use as the cover for your video.</p>
                                         <button 
                                            onClick={() => document.getElementById('cover-upload').click()} 
                                            style={{
                                                padding: '8px 16px', border: '1px solid #d0d0d5', background: 'white', 
                                                borderRadius: '2px', cursor: 'pointer', fontSize: '14px', fontWeight: 600, width: 'fit-content',
                                                fontFamily: 'inherit'
                                            }}
                                        >
                                            Select from computer
                                        </button>
                                     </div>

                                     <input 
                                        id="cover-upload" 
                                        type="file" 
                                        accept="image/*" 
                                        style={{display: 'none'}} 
                                        onChange={(e) => {
                                            if (e.target.files[0]) setCoverFile(e.target.files[0]);
                                        }} 
                                    />
                                </div>
                            </div>

                            <div style={{marginBottom: '24px'}}>
                                <label style={{fontSize: '16px', fontWeight: '600', display: 'block', marginBottom: '15px'}}>Who can watch this video</label>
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
                                <label style={{fontSize: '16px', fontWeight: '600', display: 'block', marginBottom: '15px'}}>Allow users to:</label>
                                <div style={{display: 'flex', gap: 24}}>
                                    {[
                                        { label: 'Comment', key: 'allowComments' },
                                        { label: 'Duet', key: 'allowDuet' },
                                        { label: 'Stitch', key: 'allowStitch' }
                                    ].map(opt => (
                                        <div 
                                            key={opt.key} 
                                            style={{display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer'}}
                                            onClick={() => handlePermissionToggle(opt.key)}
                                        >
                                            <div style={{
                                                width: 18, height: 18, 
                                                border: '1.5px solid #fe2c55', 
                                                backgroundColor: permissions[opt.key] ? '#fe2c55' : 'transparent', 
                                                display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 2,
                                                borderColor: permissions[opt.key] ? '#fe2c55' : '#d0d0d5'
                                            }}>
                                                {permissions[opt.key] && <AiOutlineCheck size={12} color="white" />}
                                            </div>
                                            <span style={{fontSize: 16, fontWeight: '400', color: '#161823'}}>{opt.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <div style={{display: 'flex', gap: 16, marginTop: 40, marginBottom: 200}}>
                                <button style={{
                                    width: '164px', height: '48px', border: '1px solid #d0d0d5', backgroundColor: 'white', color: '#161823', 
                                    fontWeight: '600', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontFamily: 'inherit'
                                }} onClick={() => navigate('/')}>Discard</button>
                                <button style={{
                                    width: '164px', height: '48px', border: 'none', backgroundColor: videoFile || !videoFile ? '#FE2C55' : '#e3e3e4', color: 'white', 
                                    fontWeight: '600', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontFamily: 'inherit',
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
             
             <div className="create__detailsRow">
                <div style={{display: 'flex', alignItems: 'center', gap: 10, width: '100%', borderBottom: '1px solid #eee', paddingBottom: 10}}>
                    <BsMusicNoteBeamed size={18} color="#161823" onClick={() => document.getElementById('music-upload-mobile').click()} />
                    <input 
                        type="text" 
                        placeholder="Song name (Optional)" 
                        style={{border: 'none', outline: 'none', fontSize: 14, flex: 1}}
                        value={song}
                        onChange={(e) => setSong(e.target.value)}
                    />
                    <input 
                        id="music-upload-mobile"
                        type="file" 
                        accept="audio/*" 
                        style={{display: 'none'}} 
                        onChange={(e) => {
                            if(e.target.files[0]) {
                                setSong(e.target.files[0].name.replace(/\.[^/.]+$/, "")); 
                            }
                        }}
                    />
                </div>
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
