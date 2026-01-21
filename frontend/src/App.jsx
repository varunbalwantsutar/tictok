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
import Signup from './pages/Signup';
import Discover from './pages/Discover';
import SearchResults from './pages/SearchResults';
import Explore from './pages/Explore';
import Following from './pages/Following';
import Friends from './pages/Friends';
import Analytics from './pages/Analytics';
import Inspirations from './pages/Inspirations';
import Comments from './pages/Comments';
import Create from './pages/Create';

import Sounds from './pages/Sounds';
import ChallengeHub from './pages/ChallengeHub';
import Live from './pages/Live';
import Settings from './pages/Settings';
import Messages from './pages/Messages';
import Recharge from './pages/Recharge';


function App() {
  const location = useLocation();

  return (
    <div className="app">
      <div className="app__container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login/email" element={<LoginPhoneEmail />} />
          <Route path="/otp-verification" element={<OTPVerification />} />
          <Route path="/create-profile" element={<CreateProfile />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/following" element={<Following />} />
          <Route path="/friends" element={<Friends />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/comments" element={<Comments />} />
          <Route path="/inspirations" element={<Inspirations />} />
          <Route path="/challenges" element={<ChallengeHub />} />
          <Route path="/create" element={<Create />} />
          <Route path="/live" element={<Live />} />
       
          <Route path="/sounds" element={<Sounds />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/user/:id" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/recharge" element={<Recharge />} />
        </Routes>

      </div>
    </div>
  );
}

export default App;
