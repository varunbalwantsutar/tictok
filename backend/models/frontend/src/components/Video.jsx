import React, { useRef, useState } from 'react';
import './Video.css';
import VideoFooter from './VideoFooter';
import VideoSidebar from './VideoSidebar';

function Video({ url, channel, description, song, likes, shares, messages, onProfileClick }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleVideoPress = () => {
    // if video is playing, stop it...
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <div className="video">
      {/* Always show image placeholder as requested */}
      <img 
        className="video__player"
        src={`https://picsum.photos/400/800?random=${Math.random()}`} 
        alt="video-placeholder"
        style={{width: '100%', height: '100%', objectFit: 'cover'}}
        onClick={handleVideoPress}
      />

      <VideoFooter channel={channel} description={description} song={song} />
      <VideoSidebar likes={likes} shares={shares} messages={messages} onProfileClick={onProfileClick} />
    </div>
  );
}

export default Video;
