import React from 'react';
import './App.css';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import LoginPhoneEmail from './pages/LoginPhoneEmail';
import OTPVerification from './pages/OTPVerification';
import CreateProfile from './pages/CreateProfile';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Discover from './pages/Discover';
import Explore from './pages/Explore';
import Following from './pages/Following';
import Friends from './pages/Friends';
import Analytics from './pages/Analytics';
import Inspirations from './pages/Inspirations';
import Comments from './pages/Comments';
import Create from './pages/Create';
import Inbox from './pages/Inbox';
import Sounds from './pages/Sounds';
import ChallengeHub from './pages/ChallengeHub';
import Live from './pages/Live';
import Settings from './pages/Settings';
import BottomNav from './components/BottomNav';

function App() {
  const location = useLocation();
  // Hide bottom nav on login related pages
  const hideNav = location.pathname.startsWith('/login') || 
                  location.pathname === '/otp-verification' || 
                  location.pathname === '/create-profile' ||
                  location.pathname === '/create' ||
                  location.pathname === '/analytics' ||
                  location.pathname === '/comments' ||
                  location.pathname === '/inspirations';

  return (
    <div className="app">
      <div className="app__container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/email" element={<LoginPhoneEmail />} />
          <Route path="/otp-verification" element={<OTPVerification />} />
          <Route path="/create-profile" element={<CreateProfile />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/following" element={<Following />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/inspirations" element={<Inspirations />} />
          <Route path="/challenges" element={<ChallengeHub />} />
          <Route path="/create" element={<Create />} />
          <Route path="/live" element={<Live />} />
          <Route path="/inbox" element={<Inbox />} />
          <Route path="/sounds" element={<Sounds />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}

export default App;
