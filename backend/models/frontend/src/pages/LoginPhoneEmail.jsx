import React, { useState } from 'react';
import './Login.css'; // Inheriting container styles
import './LoginPhoneEmail.css';
import { AiOutlineClose, AiOutlineLeft } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from '../axios';

function LoginPhoneEmail() {
  const [tab, setTab] = useState('phone'); // 'phone' or 'email'
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const isFormValid = () => {
    if (tab === 'phone') return phone.length > 5;
    if (tab === 'email') return email.length > 5 && password.length > 5;
    return false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    if (tab === 'email') {
        try {
            const res = await axios.post('/api/auth/login', { email, password });
            console.log("Login Success:", res.data);
            localStorage.setItem("user", JSON.stringify(res.data)); // Simple auth
            navigate('/');
        } catch (err) {
            console.error("Login Failed:", err);
            alert("Login failed! Check credentials.");
        }
    } else {
        // Phone flow (Mock)
        navigate('/otp-verification');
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
                        <label className="loginPE__label">Phone</label>
                        <div className="loginPE__inputRow">
                            <select className="loginPE__countrySelect">
                                <option value="US">US +1</option>
                                <option value="LK">LK +94</option>
                                <option value="IN">IN +91</option>
                            </select>
                            <input 
                                type="tel" 
                                className="loginPE__input" 
                                placeholder="Phone number" 
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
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
                    {tab === 'phone' ? 'Send code' : 'Log in'}
                </button>
            </form>
        </div>

        <div className="loginBottomNav">
            <p>Don't have an account?</p> <span>Sign up</span>
        </div>
      </div>
    </div>
  );
}

export default LoginPhoneEmail;
