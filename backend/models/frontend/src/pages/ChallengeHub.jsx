import React, { useState } from 'react';
import './ChallengeHub.css';
import { AiOutlineLeft, AiOutlineFire, AiOutlineCamera } from "react-icons/ai";
import { FaHashtag, FaMusic } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const CHALLENGES = [
    { 
        id: 1, 
        name: "#DanceMove", 
        desc: "Show us your best moves! The crazier the better.", 
        count: "1.5M participated",
        cover: "https://picsum.photos/400/200?random=101",
        category: "Trending"
    },
    { 
        id: 2, 
        name: "#CookOff", 
        desc: "Make your favorite meal in 60 seconds.", 
        count: "800K participated",
        cover: "https://picsum.photos/400/200?random=102",
        category: "Hashtag Challenges"
    },
    { 
        id: 3, 
        name: "#DuetThis", 
        desc: "Sing along with me! Best duets get featured.", 
        count: "2.1M participated",
        cover: "https://picsum.photos/400/200?random=103",
        category: "Duet & Stitch"
    },
];

function ChallengeHub() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Trending");
  const [selectedChallenge, setSelectedChallenge] = useState(null);

  // Detail View
  if (selectedChallenge) {
      return (
          <div className="challengeDetail">
               <div className="challengeHub__header">
                  <AiOutlineLeft style={{cursor:'pointer', fontSize: '20px'}} onClick={() => setSelectedChallenge(null)} />
                  <div style={{flex:1, textAlign:'center', fontWeight:700}}>Challenge</div>
                  <div style={{width: 20}}></div>
               </div>
               
               <div className="challengeDetail__header">
                   <div className="challengeDetail__hashtag">{selectedChallenge.name}</div>
                   <div className="challengeDetail__stats">{selectedChallenge.desc}</div>
                   <div className="challengeDetail__stats" style={{color:'white'}}>{selectedChallenge.count}</div>

                   <div className="challengeDetail__actions">
                       <button className="challengeDetail__btn challengeDetail__btn--primary" onClick={() => navigate('/create')}>
                           <AiOutlineCamera /> Join Challenge
                       </button>
                       <button className="challengeDetail__btn challengeDetail__btn--secondary" onClick={() => navigate('/create')}>
                           <FaMusic /> Use Sound
                       </button>
                   </div>
               </div>

               <div className="challengeDetail__grid">
                   {[1,2,3,4,5,6,7,8,9].map(i => (
                       <div className="challengeDetail__gridItem" key={i}>
                           <img src={`https://picsum.photos/200/300?random=${i+200}`} alt="video" />
                       </div>
                   ))}
               </div>
          </div>
      );
  }

  // Hub View
  const filteredChallenges = CHALLENGES.filter(c => activeTab === 'Trending' ? true : c.category.includes(activeTab));

  return (
    <div className="challengeHub">
       <div className="challengeHub__header">
          <AiOutlineLeft style={{cursor:'pointer', fontSize: '20px'}} onClick={() => navigate('/discover')} />
          <div className="challengeHub__title">Challenges</div>
       </div>

       <div className="challengeHub__tabs">
           {["Trending", "Hashtag Challenges", "Duet & Stitch"].map(tab => (
               <div 
                  key={tab} 
                  className={`challengeHub__tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
               >
                  {tab === 'Trending' && <AiOutlineFire style={{marginRight:4}}/>}
                  {tab === 'Hashtag Challenges' && <FaHashtag style={{marginRight:4}}/>}
                  {tab}
               </div>
           ))}
       </div>

       <div className="challengeHub__content">
           {filteredChallenges.map(challenge => (
               <div className="challengeCard" key={challenge.id} onClick={() => setSelectedChallenge(challenge)}>
                   <div className="challengeCard__cover">
                       <img src={challenge.cover} alt="cover"/>
                   </div>
                   <div className="challengeCard__info">
                       <div className="challengeCard__name">{challenge.name}</div>
                       <div className="challengeCard__desc">{challenge.desc}</div>
                       <div className="challengeCard__meta">
                           <span>{challenge.count}</span>
                           <button className="challengeCard__joinBtn">Join</button>
                       </div>
                   </div>
               </div>
           ))}
       </div>
    </div>
  );
}

export default ChallengeHub;
