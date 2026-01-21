import React, { useRef, useState } from 'react';

import VideoFooter from './VideoFooter';
import VideoSidebar from './VideoSidebar';

function Video({ id, url, channel, avatar, description, song, likes, shares, messages, onProfileClick }) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleVideoPress = () => {
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play().catch(error => console.log("Play failed", error));
      setPlaying(true);
    }
  };

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Video is visible
            const playPromise = videoRef.current.play();
            if (playPromise !== undefined) {
              playPromise.then(() => {
                setPlaying(true);
              }).catch((error) => {
                // Auto-play was prevented
                console.log("Autoplay prevented", error);
                setPlaying(false);
              });
            }
          } else {
            // Video is not visible
            if (videoRef.current) {
                videoRef.current.pause();
                setPlaying(false);
            }
          }
        });
      },
      {
        threshold: 0.6, // Trigger when 60% is visible
      }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, []);

  return (
    <div className="video">
      <video 
        className="video__player"
        loop
        ref={videoRef}
        onClick={handleVideoPress}
        src={url}
        playsInline={true}
      ></video>

      <VideoFooter channel={channel} description={description} song={song} />
      <VideoSidebar id={id} avatar={avatar} likes={likes} shares={shares} messages={messages} onProfileClick={onProfileClick} />
    </div>
  );
}

export default Video;
