import React from 'react';
import { Link } from 'react-router-dom';
import './Login.css';
import { AiOutlineQrcode, AiOutlineUser, AiFillFacebook, AiOutlineGoogle, AiFillApple, AiOutlineClose } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";

function Login() {
  return (
    <div className="loginPage">
      <div className="loginContainer">
        <div className="loginCloseBtn">
            <AiOutlineClose size={15} />
        </div>
        
        <h1 className="loginTitle">Log in to TikTok</h1>

        <div className="loginButtons">
            <button className="loginButton">
                <div className="loginButtonIcon">
                    <AiOutlineQrcode />
                </div>
                Use QR code
            </button>
            <Link to="/login/email" style={{ textDecoration: 'none' }}>
            <button className="loginButton">
                <div className="loginButtonIcon">
                    <AiOutlineUser />
                </div>
                Use phone / email / username
            </button>
            </Link>
            <button className="loginButton">
                <div className="loginButtonIcon">
                    <BsFacebook color="#1877F2" />
                </div>
                Continue with Facebook
            </button>
            <button className="loginButton">
                <div className="loginButtonIcon">
                    <AiOutlineGoogle />
                </div>
                Continue with Google
            </button>
            <button className="loginButton">
                <div className="loginButtonIcon">
                    <AiFillApple />
                </div>
                Continue with Apple
            </button>
        </div>

        <div className="loginFooterTerms">
            <p>
                By continuing with an account located in <span>Sri Lanka</span>, you agree to our <span>Terms of Service</span> and acknowledge that you have read our <span>Privacy Policy</span>.
            </p>
        </div>

        <div className="loginBottomNav">
            <p>Don't have an account?</p> <span>Sign up</span>
        </div>
      </div>
    </div>
  );
}

export default Login;
