import React, { useState } from 'react';
import './Login.css'; // Inheriting container styles
import './LoginPhoneEmail.css'; // Using input styles
import { AiOutlineClose, AiOutlineLeft } from "react-icons/ai";
import { useNavigate, Link } from 'react-router-dom';
import axios from '../axios';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const isFormValid = () => {
    return name.length > 0 && email.length > 5 && password.length > 5;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    try {
        const { data } = await axios.post('/v1/auth/register', { 
            name,
            email,
            password 
        });
        console.log("Signup Success:", data);
        
        // Auto-login after signup
        localStorage.setItem("user", JSON.stringify(data));
        
        // Navigate to optional create-profile or home
        navigate('/create-profile'); 
    } catch (err) {
        console.error("Signup Failed:", err);
        alert(err.response?.data?.message || "Signup failed! Please try again.");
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
        
        <h1 className="loginTitle">Sign up</h1>

        <div className="loginPhoneEmail">
            <h3 style={{textAlign: 'center', marginBottom: 20}}>Create your account</h3>

            <form className="loginPE__form" onSubmit={handleSubmit}>
                <div className="loginPE__inputGroup" style={{marginBottom: 10}}>
                    <input 
                        type="text" 
                        className="loginPE__passwordInput" 
                        placeholder="Full Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="loginPE__inputGroup" style={{marginBottom: 10}}>
                    <input 
                        type="email" 
                        className="loginPE__passwordInput" 
                        placeholder="Email" 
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

                <div className="loginFooterTerms" style={{marginTop: 15, marginBottom: 15}}>
                    <p>
                        By continuing, you agree to our <span>Terms of Service</span> and acknowledge that you have read our <span>Privacy Policy</span>.
                    </p>
                </div>

                <button 
                    className={`loginPE__submit ${isFormValid() ? 'active' : ''}`}
                    disabled={!isFormValid()}
                    type="submit"
                >
                    Sign up
                </button>
            </form>
        </div>

        <div className="loginBottomNav">
            <p>Already have an account?</p> 
            <Link to="/login" style={{color: '#fe2c55', fontWeight: 'bold', textDecoration: 'none', marginLeft: 5}}>
                Log in
            </Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
