import React, { useState } from 'react';
import './Login.css'; // Inheriting container styles
import './LoginPhoneEmail.css';
import { AiOutlineClose, AiOutlineLeft } from "react-icons/ai";
import { useNavigate, Link } from 'react-router-dom';
import axios from '../axios';

function LoginPhoneEmail() {
  const [tab, setTab] = useState('phone'); // 'phone' or 'email'
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('input_phone'); // 'input_phone', 'input_otp'
  const navigate = useNavigate();

  const isFormValid = () => {
    if (tab === 'phone') {
        if (step === 'input_otp') return otp.length === 6;
        return phone.length === 10; // Simple India check
    }
    if (tab === 'email') return email.length > 5 && password.length > 5;
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    if (tab === 'email') {
        // ... (existing email logic)
        try {
            const res = await axios.post('/v1/auth/login', { email, password });
            console.log("Login Success:", res.data);
            localStorage.setItem("user", JSON.stringify(res.data)); 
            navigate('/');
        } catch (err) {
            console.error("Login Failed:", err);
            alert("Login failed! Check credentials.");
        }
    } else {
        // Phone flow
        if (step === 'input_phone') {
            // Send OTP
            try {
                // Ensure strictly 10 digits for India
                if (!/^\d{10}$/.test(phone)) {
                    alert("Please enter a valid 10-digit Indian phone number.");
                    return;
                }
                const res = await axios.post('/v1/auth/send-otp', { phone: `+91${phone}` });
                console.log("OTP Sent:", res.data);
                if (res.data.devOtp) alert(`Dev Note: OTP is ${res.data.devOtp}`); // Dev Helper
                setStep('input_otp');
            } catch (err) {
                console.error("OTP Failed:", err);
                alert("Failed to send OTP.");
            }
        } else {
            // Verify OTP
            try {
                 const res = await axios.post('/v1/auth/verify-otp', { phone: `+91${phone}`, otp });
                 console.log("Login Success:", res.data);
                 localStorage.setItem("user", JSON.stringify(res.data));
                 navigate('/');
            } catch (err) {
                console.error("Verify Failed:", err);
                alert("Invalid OTP.");
            }
        }
    }
  };

  return (
    <div className="loginPage">
      <div className="loginContainer">
        <div className="backButton" onClick={() => navigate('/login')}>
            <AiOutlineLeft />
        </div>
        <div className="loginCloseBtn" onClick={() => navigate('/')}>
            <AiOutlineClose size={15} />
        </div>
        
        <h1 className="loginTitle">Log in</h1>

        <div className="loginPhoneEmail">
            <div className="loginPE__header">
                <div 
                    className={`loginPE__tab ${tab === 'phone' ? 'active' : ''}`}
                    onClick={() => setTab('phone')}
                >
                    Phone
                </div>
                <div 
                    className={`loginPE__tab ${tab === 'email' ? 'active' : ''}`}
                    onClick={() => setTab('email')}
                >
                    Email / Username
                </div>
            </div>

            <form className="loginPE__form" onSubmit={handleSubmit}>
                {tab === 'phone' ? (
                    <div className="loginPE__inputGroup">
                         {step === 'input_phone' ? (
                             <>
                                <label className="loginPE__label">Phone</label>
                                <div className="loginPE__inputRow">
                                    <select className="loginPE__countrySelect" disabled>
                                        <option value="IN">IN +91</option>
                                    </select>
                                    <input 
                                        type="tel" 
                                        className="loginPE__input" 
                                        placeholder="Phone number" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        maxLength={10}
                                    />
                                </div>
                             </>
                         ) : (
                             <>
                                <label className="loginPE__label">Enter 6-digit code</label>
                                <div style={{fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 12, lineHeight: '1.5'}}>
                                    Your code was sent to +91 {phone} <br/>
                                    <span style={{color: '#fe2c55', cursor: 'pointer', fontWeight: 'bold'}} onClick={() => setStep('input_phone')}>
                                        Edit number
                                    </span>
                                </div>
                                <div className="loginPE__inputRow">
                                    <input 
                                        type="text" 
                                        className="loginPE__input" 
                                        placeholder="Enter 6-digit code" 
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        maxLength={6}
                                    />
                                </div>
                             </>
                         )}
                    </div>
                ) : (
                    <>
                        <div className="loginPE__inputGroup">
                            <label className="loginPE__label">Email or Username</label>
                            <input 
                                type="text" 
                                className="loginPE__passwordInput" 
                                placeholder="Email or Username" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="loginPE__inputGroup">
                            <input 
                                type="password" 
                                className="loginPE__passwordInput" 
                                placeholder="Password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <div className="loginPE__reset">
                            Forgot password?
                        </div>
                    </>
                )}

                <button 
                    className={`loginPE__submit ${isFormValid() ? 'active' : ''}`}
                    disabled={!isFormValid()}
                    type="submit"
                >
                    {tab === 'phone' ? (step === 'input_phone' ? 'Send code' : 'Log in') : 'Log in'}
                </button>
            </form>
        </div>

        <div className="loginBottomNav">
            <p>Don't have an account?</p> 
            <Link to="/signup" style={{color: '#fe2c55', fontWeight: 'bold', textDecoration: 'none', marginLeft: 5}}>
                Sign up
            </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPhoneEmail;
