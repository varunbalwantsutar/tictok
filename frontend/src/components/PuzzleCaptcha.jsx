import React, { useState, useRef, useEffect } from 'react';
import { AiOutlineClose, AiOutlineReload, AiOutlineInfoCircle } from 'react-icons/ai';
import { BsArrowRight } from 'react-icons/bs';

const PuzzleCaptcha = ({ onVerify, onClose }) => {
  const [sliderValue, setSliderValue] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Random position for the target gap (between 20% and 80% width)
  const [targetPosition, setTargetPosition] = useState(Math.floor(Math.random() * (220 - 80) + 80)); 
  
  const handleSliderChange = (e) => {
    setSliderValue(parseInt(e.target.value));
  };

  const handleDragStart = () => setIsDragging(true);
  
  const handleDragEnd = () => {
    setIsDragging(false);
    // Tolerance check (within +/- 5px)
    if (Math.abs(sliderValue - targetPosition) < 10) {
        setIsVerified(true);
        setTimeout(() => {
            onVerify();
        }, 500);
    } else {
        // Reset if failed
        // Optional: shake animation or just reset
        setSliderValue(0);
    }
  };

  return (
    <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2000,
        display: 'flex', justifyContent: 'center', alignItems: 'center'
    }}>
        <div style={{
            width: '340px', backgroundColor: '#1e1e1e', borderRadius: '8px', 
            padding: '20px', color: 'white', position: 'relative',
            boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
        }}>
            <div style={{position: 'absolute', top: 15, right: 15, cursor: 'pointer', zIndex: 10}} onClick={onClose}>
                <AiOutlineClose size={20} color="#888" />
            </div>

            <h3 style={{fontSize: '16px', fontWeight: '400', marginBottom: '20px', textAlign: 'left', color: '#eee'}}>
                Drag the slider to fit the puzzle
            </h3>

            {/* Puzzle Image Container */}
            <div style={{
                position: 'relative', width: '300px', height: '180px', 
                backgroundColor: '#ffffff', marginBottom: '20px', overflow: 'hidden',
                borderRadius: '4px'
            }}>
                {/* Background Image */}
                <img 
                    src="https://picsum.photos/300/180?random=1" 
                    alt="puzzle-bg" 
                    style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}} 
                />

                {/* The "Hole" (Target) */}
                <div style={{
                    position: 'absolute', top: '50px', left: `${targetPosition}px`,
                    width: '50px', height: '50px', backgroundColor: 'rgba(0,0,0,0.6)',
                    boxShadow: 'inset 0 0 5px rgba(0,0,0,0.8)',
                    zIndex: 1
                }}></div>

                {/* The "Piece" (Moving) */}
                <div style={{
                    position: 'absolute', top: '50px', left: `${sliderValue}px`,
                    width: '50px', height: '50px',
                    backgroundImage: 'url(https://picsum.photos/300/180?random=1)',
                    backgroundPosition: `-${targetPosition}px -50px`, // Match the hole's position in the image
                    border: '2px solid white',
                    boxShadow: '0 0 5px rgba(0,0,0,0.5)',
                    zIndex: 2,
                    cursor: 'grab'
                }}></div>
            </div>

            {/* Slider Controls */}
            <div style={{position: 'relative', width: '100%', height: '40px', backgroundColor: '#333', borderRadius: '20px', display: 'flex', alignItems: 'center'}}>
                
                <div style={{position: 'absolute', left: 15, fontSize: '12px', color: '#aaa', fontWeight: 600}}>
                    Slide to verify
                </div>

                <input 
                    type="range" 
                    min="0" 
                    max="250" // 300px width - 50px piece width
                    value={sliderValue} 
                    onChange={handleSliderChange}
                    onMouseDown={handleDragStart}
                    onMouseUp={handleDragEnd}
                    onTouchStart={handleDragStart}
                    onTouchEnd={handleDragEnd}
                    style={{
                        width: '100%', height: '100%', opacity: 0, cursor: 'pointer', zIndex: 5, position: 'absolute', top: 0, left: 0
                    }}
                />
                
                {/* Custom Thumb / Slider Handle Visual */}
                <div style={{
                    position: 'absolute', left: `${sliderValue}px`, // Simple tracking, normally needs offset calc
                    width: '40px', height: '40px', borderRadius: '50%', 
                    backgroundColor: '#555', border: '2px solid #888',
                    display: 'flex', justifyContent: 'center', alignItems: 'center',
                    pointerEvents: 'none',
                    transition: isDragging ? 'none' : 'left 0.2s',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    zIndex: 4
                }}>
                    <BsArrowRight color="white" />
                </div>
            </div>

            <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', 
                borderTop: '1px solid #333', paddingTop: '10px'
            }}>
                 <div style={{display: 'flex', alignItems: 'center', gap: 5, color: '#888', fontSize: '12px'}}>
                    <AiOutlineReload size={16} />
                    <AiOutlineInfoCircle size={16} />
                 </div>
                 <div style={{color: '#888', fontSize: '12px'}}>
                     Audio
                 </div>
            </div>
        </div>
    </div>
  );
};

export default PuzzleCaptcha;
