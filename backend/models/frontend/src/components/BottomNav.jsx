import React from 'react';
import './BottomNav.css';
import { AiFillHome, AiOutlineSearch, AiOutlineMessage, AiOutlineUser } from "react-icons/ai";
import { IoAdd } from "react-icons/io5";
import { useLocation, useNavigate } from 'react-router-dom';

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="bottomNav">
      <div 
        className={`bottomNav__icon ${isActive('/') ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <AiFillHome />
        <span>Home</span>
      </div>

      <div 
        className={`bottomNav__icon ${isActive('/discover') ? 'active' : ''}`}
        onClick={() => navigate('/discover')}
      >
        <AiOutlineSearch />
        <span>Discover</span>
      </div>

      <div className="bottomNav__add" onClick={() => navigate('/create')}>
          <div className="bottomNav__addCenter">
            <IoAdd />
          </div>
      </div>

      <div 
        className={`bottomNav__icon ${isActive('/inbox') ? 'active' : ''}`}
        onClick={() => navigate('/inbox')}
      >
        <AiOutlineMessage />
        <span>Inbox</span>
      </div>

      <div 
        className={`bottomNav__icon ${isActive('/profile') ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
      >
        <AiOutlineUser />
        <span>Profile</span>
      </div>
    </div>
  );
}

export default BottomNav;
