import React from 'react';
import './VideoFooter.css';
import { IoMusicalNote } from "react-icons/io5";

function VideoFooter({ channel, description, song }) {
  return (
    <div className="videoFooter">
      <div className="videoFooter__text">
        <h3>@{channel}</h3>
        <p>{description}</p>
        <div className="videoFooter__ticker">
            <IoMusicalNote className="videoFooter__icon" />
            <div className="ticker">
                <p>{song}</p>
            </div>
        </div>
      </div>
      <img
        className="videoFooter__record"
        src="https://static.thenounproject.com/png/934821-200.png"
        alt="record"
      />
    </div>
  );
}

export default VideoFooter;
