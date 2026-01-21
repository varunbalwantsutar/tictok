import React, { useState, useEffect } from 'react';
import './Discover.css';
import { AiOutlineSearch, AiOutlineFire, AiOutlineClose, AiFillEnvironment } from "react-icons/ai";
import { FaHashtag, FaMusic } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import LeftSidebar from '../components/LeftSidebar';
import axios from '../axios';


function Discover() {
  /* State */
  const [suggestedUsers, setSuggestedUsers] = useState([]);
  const navigate = useNavigate();
  const [isSearchActive, setIsSearchActive] = useState(false);
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Top");
  const [showResults, setShowResults] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

  // Fetch Users from API
  useEffect(() => {
    // Restore Responsive Logic
    const handleResize = () => setIsDesktop(window.innerWidth > 1000);
    window.addEventListener('resize', handleResize);

    async function fetchUsers() {
        try {
            const { data } = await axios.get('/v1/users');
            // Map backend user to frontend display format
            const mappedUsers = data.map(u => ({
                name: u.username,
                followers: `${u.followersCount || 0}`,
                pic: u.avatar,
                isFollowing: false,
                bio: u.name // using name as bio for display context
            }));
            setSuggestedUsers(mappedUsers);
        } catch (error) {
            console.error("Failed to fetch users", error);
        }
    }
    fetchUsers();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Placeholder Data for Landing
  const trendingHashtags = ["#dance", "#comedy", "#fitness", "#foodie", "#travel"];
  const popularSounds = ["Neon Dreams", "Spring Vibe", "Urban Beat", "LoFi Chill"];

  const toggleFollow = (userName) => {
      // Toggle for suggestions
      setSuggestedUsers(prev => prev.map(u => 
          u.name === userName ? { ...u, isFollowing: !u.isFollowing } : u
      ));
      // Toggle for search results
      setSearchResults(prev => prev.map(u => 
        u.name === userName ? { ...u, isFollowing: !u.isFollowing } : u
      ));
  };
  
  const othersSearchedFor = [
      "lamine yamal dance", "lamine yamal vs vini jr", "lamine yamal edit", "raphinha", "lamine yamal girlfriend", 
      "Lamine Yamal Dribble Avis", "cubarsi", "alexa padilla", "bellingham", "cole palmer"
  ];

  /* Handler Functions */
  const handleSearchFocus = () => {
    setIsSearchActive(true);
  };

  const handleCancel = () => {
    setIsSearchActive(false);
    setShowResults(false);
    setQuery("");
  };

  const performSearch = async (searchTerm) => {
      if (!searchTerm.trim()) return;
      try {
          // Use the real backend search API
          const { data } = await axios.get(`/v1/users/search?q=${searchTerm}`);
          const mappedResults = data.map(u => ({
            name: u.username,
            followers: `${u.followersCount || 0}`,
            pic: u.avatar || "https://i.pravatar.cc/150?u=test",
            isFollowing: false,
            bio: u.name || 'User'
        }));
        setSearchResults(mappedResults);
        setShowResults(true);
      } catch (error) {
          console.error("Search failed", error);
          // Fallback to client-side filtering if API fails or for demo
           const filtered = suggestedUsers.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()));
           setSearchResults(filtered);
           setShowResults(true);
      }
  };

  const handleSubmit = (e) => {
    if (e.key === 'Enter') {
        performSearch(query);
    }
  };

  const renderLanding = () => (
    <>
        <div className="discover__section" style={{cursor: 'pointer'}} onClick={() => navigate('/challenges')}>
            <div className="discover__sectionTitle"><AiOutlineFire color="#fe2c55" /> Trending Challenges & Hashtags</div>
            <div className="discover__tags">
                {trendingHashtags.map(tag => (
                    <div className="discover__tag" key={tag} onClick={() => {setQuery(tag); performSearch(tag);}}>
                        <FaHashtag /> {tag.replace('#', '')}
                    </div>
                ))}
            </div>
        </div>

        <div className="discover__section">
            <div className="discover__sectionTitle"><FaMusic color="#00f2ea" /> Popular Sounds</div>
            <div className="discover__tags">
                {popularSounds.map(sound => (
                    <div className="discover__tag" key={sound} onClick={() => {setQuery(sound); performSearch(sound);}}>
                        <FaMusic /> {sound}
                    </div>
                ))}
            </div>
        </div>

        <div className="discover__section">
            <div className="discover__sectionTitle">💡 Suggested Searches</div>
            <div className="discover__cardRow">
                {[1,2,3,4].map(i => (
                    <div className="discover__card" key={i}>
                         <img src={`https://picsum.photos/150/200?random=${i}`} alt="suggested" />
                         <span className="discover__cardText">Strategy {i}</span>
                    </div>
                ))}
            </div>
        </div>
    </>
  );

  const renderSuggestions = () => (
    <div className="discover__suggestions">
        {suggestedUsers.filter(u => u.name.toLowerCase().includes(query.toLowerCase())).map(user => (
            <div className="discover__suggestionItem" key={user.name} onClick={() => {setQuery(user.name); performSearch(user.name);}}>
                <AiOutlineSearch /> {user.name}
            </div>
        ))}
        {trendingHashtags.filter(t => t.toLowerCase().includes(query.toLowerCase())).map(tag => (
             <div className="discover__suggestionItem" key={tag} onClick={() => {setQuery(tag); performSearch(tag);}}>
                <AiOutlineSearch /> {tag}
            </div>
        ))}
        {query && (
            <div className="discover__suggestionItem" onClick={() => performSearch(query)}>
                <AiOutlineSearch /> Search for "{query}"
            </div>
        )}
    </div>
  );

  const renderResults = () => (
      <>
        <div className="discover__tabs">
            {["Top", "Users", "Videos", "LIVE", "Sounds", "Shop", "Places"].map(tab => (
                <div 
                    key={tab} 
                    className={`discover__tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                >
                    {tab}
                </div>
            ))}
        </div>

        <div className="discover__resultsContainer" style={{display: 'flex', height: 'calc(100% - 110px)'}}>
            <div className="discover__mainContent" style={{flex: 1, overflowY: 'auto', padding: '10px 20px'}}>
                {/* Users Tab or Top Tab User Section */}
                {(activeTab === "Users" || activeTab === "Top") && (
                    <div className="discover__sectionGroup">
                        {activeTab === "Top" && <div style={{fontWeight: 'bold', marginBottom: 10, fontSize: 16}}>Users</div>}
                        {searchResults.length === 0 && <div style={{padding: 20, color:'#888'}}>No users found.</div>}
                        {searchResults.map(user => (
                            <div className="discover__userItem" key={user.name} style={{padding: '12px 0', borderBottom: '1px solid #222'}}>
                                <img src={user.pic} className="discover__userAvatar" alt="user" style={{width: 60, height: 60}} />
                                <div className="discover__userInfo">
                                    <div className="discover__userName" style={{fontSize: 16}}>{user.name}</div>
                                    <div className="discover__userMeta" style={{color: '#aaa', fontSize: 13}}>{user.bio} · {user.followers} Followers</div>
                                </div>
                                <button 
                                    className={`discover__followBtn ${user.isFollowing ? 'following' : ''}`}
                                    style={user.isFollowing ? {backgroundColor: '#333', color: 'white', border: '1px solid #444'} : {backgroundColor: '#fe2c55', width: 100}}
                                    onClick={() => toggleFollow(user.name)}
                                >
                                    {user.isFollowing ? 'Following' : 'Follow'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
                {/* Videos Grid */}
                {(activeTab === "Videos" || activeTab === "Top") && (
                     <div className="discover__sectionGroup" style={{marginTop: 20}}>
                        {activeTab === "Top" && <div style={{fontWeight: 'bold', marginBottom: 10, fontSize: 16}}>Videos</div>}
                        <div className="profile__grid" style={{gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 15}}>
                            {[1,2,3,4,5,6,7,8,9].map(v => (
                                <div className="profile__gridItem" key={v} style={{height: 280, position: 'relative', borderRadius: 8, overflow: 'hidden'}}>
                                    <img src={`https://picsum.photos/200/350?random=${v+500}`} style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="res"/>
                                    <div style={{position: 'absolute', bottom: 5, left: 5, fontSize: 12, fontWeight: 'bold'}}>
                                        ▷ {(Math.random() * 900).toFixed(1)}K
                                    </div>
                                </div>
                            ))}
                        </div>
                     </div>
                )}

                {/* LIVE Grid */}
                {(activeTab === "LIVE" || activeTab === "Top") && (
                    <div className="discover__sectionGroup" style={{marginTop: 20}}>
                        {activeTab === "Top" && <div style={{fontWeight: 'bold', marginBottom: 10, fontSize: 16}}>LIVE</div>}
                        <div className="profile__grid" style={{gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 15}}>
                            {[1,2,3,4,5,6].map(i => (
                                <div key={i} style={{height: 320, position: 'relative', borderRadius: 8, overflow: 'hidden', backgroundColor: '#222'}}>
                                    {/* Main Live Image */}
                                    <img src={`https://picsum.photos/300/400?random=${i+800}`} style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="live" />
                                    
                                    {/* LIVE Badge */}
                                    <div style={{position: 'absolute', top: 10, left: 10, backgroundColor: '#fe2c55', padding: '2px 6px', borderRadius: 4, fontSize: 11, fontWeight: 'bold'}}>
                                        LIVE
                                    </div>

                                    {/* Viewers Overlay */}
                                    <div style={{position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: 4, fontSize: 11}}>
                                        {(Math.random() * 10 + 1).toFixed(1)}k viewers
                                    </div>

                                    {/* Bottom Info Gradient */}
                                    <div style={{position: 'absolute', bottom: 0, left: 0, width: '100%', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', padding: '10px'}}>
                                         <div style={{fontSize: 14, fontWeight: 'bold', marginBottom: 5}}>Join the vibe! ✨</div>
                                         <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                                            <img src={`https://i.pravatar.cc/150?u=${i+50}`} style={{width: 24, height: 24, borderRadius: '50%'}} alt="u" />
                                            <span style={{fontSize: 12, color: '#ddd'}}>user_{i}_live</span>
                                         </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Right Sidebar - Others Searched For */}
            <div className="discover__rightSidebar" style={{width: 300, padding: '20px', borderLeft: '1px solid #222', display: window.innerWidth > 800 ? 'block' : 'none'}}>
                <div style={{fontWeight: 'bold', fontSize: 14, marginBottom: 15, color: '#ccc'}}>Others searched for</div>
                {othersSearchedFor.map((term, idx) => (
                    <div key={idx} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 14, cursor: 'pointer', color: '#eee'}}>
                        <span>{term}</span>
                        <span style={{color: '#666'}}>›</span>
                    </div>
                ))}
            </div>
        </div>
      </>
  );

  return (
    <div className="discover" style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', overflow: 'hidden'}}>
      {isDesktop && <LeftSidebar />}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden'}}>
          <div className="discover__searchBarContainer">
            <div className="discover__searchBar">
                <AiOutlineSearch className="discover__searchIcon" />
                <input 
                    type="text" 
                    className="discover__searchInput" 
                    placeholder="Search users, hashtags, sounds" 
                    onFocus={handleSearchFocus}
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSubmit}
                />
                {query && <AiOutlineClose onClick={() => setQuery("")} style={{cursor:'pointer'}}/>}
            </div>
            {isSearchActive && <span className="discover__cancel" onClick={handleCancel}>Cancel</span>}
          </div>

          {!isSearchActive && !showResults && renderLanding()}
          {isSearchActive && !showResults && renderSuggestions()}
          {showResults && renderResults()}
      </div>
    </div>
  );
}



export default Discover;
