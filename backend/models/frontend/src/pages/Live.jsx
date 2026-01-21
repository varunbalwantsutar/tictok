import React, { useState, useEffect, useRef } from 'react';
import './Live.css';
import { AiOutlineClose, AiOutlineCamera, AiOutlineEye, AiOutlineGift, AiOutlineHeart, AiOutlineUser } from "react-icons/ai";
import { BsChatDots, BsThreeDots } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';

function Live() {
  const navigate = useNavigate();
  const [isLive, setIsLive] = useState(false); // Setup vs Streaming state
  const [streamTitle, setStreamTitle] = useState("");
  const [viewers, setViewers] = useState(0);
  const [hearts, setHearts] = useState([]);
  const [chatMessages, setChatMessages] = useState([
      { id: 1, user: "fan_1", text: "Waiting for stream! 🔥" },
  ]);
  const videoRef = useRef(null);

  // Initialize Camera for Preview
  useEffect(() => {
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
    
    // Cleanup
    return () => {
        if(videoRef.current && videoRef.current.srcObject) {
            const tracks = videoRef.current.srcObject.getTracks();
            tracks.forEach(track => track.stop());
        }
    };
  }, [isLive]); // Re-run if we might switch contexts, though mostly keeping tracking

  // Simulate Live Interactions
  useEffect(() => {
      if (!isLive) return;
      
      const interval = setInterval(() => {
          // Add viewer
          setViewers(v => v + Math.floor(Math.random() * 5));
          
          // Random Chat
          if(Math.random() > 0.6) {
              const newMsg = {
                  id: Date.now(),
                  user: `user_${Math.floor(Math.random()*100)}`,
                  text: ["Wow!", "Cool setup", "Hello!", "❤️❤️❤️", "Notice me!"][Math.floor(Math.random()*5)]
              };
              setChatMessages(prev => [...prev.slice(-10), newMsg]); // Keep last 10
          }

          // Random Hearts
          if(Math.random() > 0.5) {
              const heartId = Date.now();
              setHearts(prev => [...prev, heartId]);
              setTimeout(() => {
                  setHearts(prev => prev.filter(h => h !== heartId));
              }, 2000); // Remove after animation
          }

      }, 2000);

      return () => clearInterval(interval);
  }, [isLive]);

  const handleStartLive = () => {
      if(!streamTitle.trim()) {
          alert("Please enter a title for your live stream!");
          return;
      }
      setIsLive(true);
  };

  const handleEndLive = () => {
      if(window.confirm("End live video?")) {
          navigate('/');
      }
  };

  if (isLive) {
      return (
          <div className="liveStream">
              <video ref={videoRef} className="liveStream__video" autoPlay muted playsInline />
              
              <div className="liveStream__overlay">
                  {/* Top Bar */}
                  <div className="liveStream__top">
                      <div className="liveStream__hostInfo">
                          <img src="https://i.pravatar.cc/150?u=me" className="liveStream__avatar" alt="host" />
                          <div className="liveStream__username">Me</div>
                      </div>
                      <div className="liveStream__meta">
                          <div className="liveStream__viewerCount">
                              <AiOutlineEye /> {viewers}
                          </div>
                          <button className="liveStream__close" onClick={handleEndLive}><AiOutlineClose /></button>
                      </div>
                  </div>

                  {/* Floating Hearts */}
                  {hearts.map(h => (
                      <div key={h} className="liveStream__heart">❤️</div>
                  ))}

                  {/* Bottom Area */}
                  <div className="liveStream__bottom">
                      <div className="liveStream__chat">
                          {chatMessages.map(msg => (
                              <div key={msg.id} className="liveStream__chatMsg">
                                  <span className="liveStream__chatUser">{msg.user}</span>
                                  {msg.text}
                              </div>
                          ))}
                      </div>

                      <div className="liveStream__actions">
                          <input type="text" className="liveStream__input" placeholder="Say something..." />
                          <button className="liveStream__iconBtn"><BsThreeDots /></button>
                          <button className="liveStream__iconBtn liveStream__giftBtn"><AiOutlineGift /></button>
                      </div>
                  </div>
              </div>
          </div>
      );
  }

  // Setup Screen
  return (
    <div className="liveSetup">
        <video ref={videoRef} className="liveSetup__cameraLayer" autoPlay muted playsInline />
        
        <div className="liveSetup__ui">
            <div className="liveSetup__header">
                <AiOutlineClose size={24} onClick={() => navigate('/create')} style={{cursor:'pointer'}} />
                <div style={{fontWeight:600}}>Add Live Details</div>
                <div style={{width: 24}}></div>
            </div>

            <div className="liveSetup__form">
                <div className="liveSetup__thumbUpload">
                    <AiOutlineCamera size={24}/>
                    Change Cover
                </div>
                <div className="liveSetup__inputs">
                    <input 
                        type="text" 
                        className="liveSetup__titleInput" 
                        placeholder="Add a title to chat..." 
                        value={streamTitle}
                        onChange={e => setStreamTitle(e.target.value)}
                    />
                    <div className="liveSetup__category">
                        Select Category &gt;
                    </div>
                </div>
            </div>

            <button className="liveSetup__goLiveBtn" onClick={handleStartLive}>
                Go Live
            </button>
        </div>
    </div>
  );
}

export default Live;
