import React, { useState, useEffect, useRef } from 'react';
import './Login.css';
import './OTPVerification.css';
import { AiOutlineClose, AiOutlineLeft } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from '../axios';

function OTPVerification() {
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [timer, setTimer] = useState(60);
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
      // Backspace functionality
      if (e.key === "Backspace" && !otp[index] && index > 0) {
          inputRefs.current[index - 1].focus();
      }
  };

  const isComplete = otp.every(d => d !== "");

  const handleVerify = async () => {
      if (isComplete) {
          // Verify Mock Code...
          
          // Auto-Register/Login a temporary user to enable "Create Profile" flow functionality
          try {
              const randomSuffix = Math.floor(Math.random() * 10000);
              const mockUser = {
                  username: `user_phone_${randomSuffix}`,
                  email: `phone${randomSuffix}@test.com`,
                  password: 'password123',
                  name: 'Phone User'
              };
              
              // Try registering
              const { data } = await axios.post('/v1/auth/register', mockUser);
              
              // Save token
              localStorage.setItem('user', JSON.stringify(data));
              
              navigate('/create-profile');
          } catch (error) {
              console.error("Mock auth failed", error);
              // Fallback for demo if generic error (e.g. user exists?)
              navigate('/create-profile'); 
          }
      }
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <div className="backButton" onClick={() => navigate('/login/email')}>
            <AiOutlineLeft />
        </div>
        <div className="loginCloseBtn" onClick={() => navigate('/')}>
            <AiOutlineClose size={15} />
        </div>

        <div className="otpVerification">
            <h2 className="otp__title">Enter 6-digit code</h2>
            <p className="otp__subtitle">Your code was sent to +1 8*********</p>

            <div className="otp__inputs">
                {otp.map((data, index) => (
                    <input
                        className="otp__input"
                        type="text"
                        name="otp"
                        maxLength="1"
                        key={index}
                        value={data}
                        ref={el => inputRefs.current[index] = el}
                        onChange={e => handleChange(e.target, index)}
                        onKeyDown={e => handleKeyDown(e, index)}
                        onFocus={e => e.target.select()}
                    />
                ))}
            </div>

            <div className="otp__timer">
                {timer > 0 ? (
                    `Resend code: ${timer}s`
                ) : (
                    <>
                        Didn't receive code? <span className="otp__resend" onClick={() => setTimer(60)}>Resend</span>
                    </>
                )}
            </div>

            <button 
                className={`loginPE__submit ${isComplete ? 'active' : ''}`}
                disabled={!isComplete}
                onClick={handleVerify}
            >
                Verify & Continue
            </button>
        </div>
        
        {/* Footer hidden or optional here per designs, keeping consistent login container style */}
      </div>
    </div>
  );
}

export default OTPVerification;
