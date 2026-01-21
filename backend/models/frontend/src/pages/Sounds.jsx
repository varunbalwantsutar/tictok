import React, { useState } from 'react';
import './Sounds.css';
import { AiOutlineArrowLeft, AiOutlineSearch, AiOutlinePlayCircle, AiOutlinePauseCircle } from "react-icons/ai";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';

const MOCK_SOUNDS = [
    { id: 1, name: "Neon Dreams", author: "Neon Girl", duration: "0:30", uses: "1.2M", cover: "https://picsum.photos/100?random=1" },
    { id: 2, name: "Urban Beat", author: "DJ Cool", duration: "0:15", uses: "500K", cover: "https://picsum.photos/100?random=2" },
    { id: 3, name: "Funny Laugh", author: "Comedy King", duration: "0:10", uses: "2.3M", cover: "https://picsum.photos/100?random=3" },
    { id: 4, name: "Spring Vibe", author: "Nature Sounds", duration: "0:45", uses: "100K", cover: "https://picsum.photos/100?random=4" },
    { id: 5, name: "Space Journey", author: "SciFi World", duration: "1:00", uses: "50K", cover: "https://picsum.photos/100?random=5" },
];

function Sounds() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Trending");
  const [playing, setPlaying] = useState(null); // ID of playing sound
  const [saved, setSaved] = useState([]); // Array of saved sound IDs

  const togglePlay = (id) => {
      if (playing === id) {
          setPlaying(null);
      } else {
          setPlaying(id);
      }
  };

  const toggleSave = (id) => {
      if (saved.includes(id)) {
          setSaved(saved.filter(s => s !== id));
      } else {
          setSaved([...saved, id]);
      }
  };

  const handleUseSound = (sound) => {
      // In a real app, this would pass the sound to the Create page
      navigate('/create', { state: { selectedSound: sound } });
  };

  return (
    <div className="sounds">
      <div className="sounds__header">
          <AiOutlineArrowLeft className="sounds__back" onClick={() => navigate(-1)} />
          <div className="sounds__search">
              <AiOutlineSearch />
              <input type="text" className="sounds__searchInput" placeholder="Search sounds" />
          </div>
      </div>

      <div className="sounds__tabs">
          {["Trending", "Favorites", "Recommended"].map(tab => (
              <div 
                key={tab} 
                className={`sounds__tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                  {tab}
              </div>
          ))}
      </div>

      <div className="sounds__list">
          {MOCK_SOUNDS.map(sound => (
              <div className="sounds__item" key={sound.id}>
                  <div className="sounds__cover" onClick={() => togglePlay(sound.id)}>
                      <img src={sound.cover} alt="cover" />
                      <div className="sounds__playOverlay">
                          {playing === sound.id ? <AiOutlinePauseCircle /> : <AiOutlinePlayCircle />}
                      </div>
                  </div>
                  <div className="sounds__info">
                      <div className="sounds__name">{sound.name}</div>
                      <div className="sounds__author">{sound.author}</div>
                      <div className="sounds__meta">{sound.duration} • {sound.uses} videos</div>
                  </div>
                  <div className="sounds__actions">
                      <div className="sounds__save" onClick={() => toggleSave(sound.id)}>
                          {saved.includes(sound.id) ? <BsBookmarkFill color="#fe2c55"/> : <BsBookmark />}
                      </div>
                      <button className="sounds__useBtn" onClick={() => handleUseSound(sound)}>Use Sound</button>
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
}

export default Sounds;
