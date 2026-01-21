import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsChevronDown, BsPlayFill, BsHeartFill } from "react-icons/bs";
import { useNavigate } from 'react-router-dom';

function Inspirations() {
    const navigate = useNavigate();
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [activeTab, setActiveTab] = useState("Trending");
    const [contentType, setContentType] = useState("Posts");
    const [activeCategory, setActiveCategory] = useState("All");
    const [recommendedFilter, setRecommendedFilter] = useState("Similar posts");

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const categories = ["All", "Entertainment", "Beauty & Style", "Performance", "Sports & Outdoors", "Talent", "Nature", "Lifestyle", "Culture, Education & Technology", "Family & Relationships", "Vehicles"];

    // Mock Posts Data
    const posts = Array(15).fill(null).map((_, i) => ({
        id: i + 1,
        title: "Funny video #" + (i+1) + " trending now",
        author: "user_" + (i+1), 
        authorAvatar: `https://i.pravatar.cc/150?u=user_${i}`,
        views: (Math.random() * 200 + 1).toFixed(1) + "M",
        likes: (Math.random() * 20).toFixed(1) + "M",
        thumbnail: `https://picsum.photos/400/600?random=${i}`
    }));

    // Mock Creators Data
    const creators = Array(9).fill(null).map((_, i) => ({
        id: i + 1,
        name: "Creator " + (i+1),
        handle: "creator_handle_" + (i+1),
        followers: (Math.random() * 10 + 1).toFixed(1) + "M",
        bio: "Creative content creator with amazing videos",
        avatar: `https://i.pravatar.cc/150?u=creator_${i}`,
        videos: [
            { id: 1, views: (Math.random() * 50).toFixed(1) + "M", thumbnail: `https://picsum.photos/300/400?random=${i}1` },
            { id: 2, views: (Math.random() * 20).toFixed(1) + "M", thumbnail: `https://picsum.photos/300/400?random=${i}2` },
            { id: 3, views: (Math.random() * 10).toFixed(1) + "M", thumbnail: `https://picsum.photos/300/400?random=${i}3` }
        ]
    }));

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100vh', backgroundColor: '#f8f8f8', overflow: 'hidden', fontFamily: 'Arial, sans-serif'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column'}}>
                
                {/* Header Tabs */}
                <div style={{
                    backgroundColor: 'white', 
                    padding: '0 40px', 
                    borderBottom: '1px solid #e0e0e0', 
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    minHeight: '60px'
                }}>
                    <div style={{display: 'flex', gap: '30px', height: '100%'}}>
                        {["Trending", "Recommended", "My inspirations"].map(tab => (
                            <div 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    fontSize: '16px', 
                                    fontWeight: activeTab === tab ? '600' : '400', 
                                    color: activeTab === tab ? 'black' : '#888', 
                                    cursor: 'pointer',
                                    borderBottom: activeTab === tab ? '2px solid black' : '2px solid transparent',
                                    paddingTop: '2px'
                                }}
                            >
                                {tab}
                            </div>
                        ))}
                    </div>
                     <img 
                         src={JSON.parse(localStorage.getItem('user') || '{}').avatar || "https://i.pravatar.cc/150?u=dev"} 
                         style={{width: 32, height: 32, borderRadius: '50%', cursor: 'pointer'}} 
                         alt="profile" 
                         onClick={() => navigate('/profile')}
                     />
                </div>


                {/* --- TRENDING TAB --- */}
                {activeTab === 'Trending' && (
                    <>
                        {/* Filters Section */}
                        <div style={{padding: '24px 40px 10px 40px', backgroundColor: '#f8f8f8'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                                <div style={{display: 'flex', gap: '10px'}}>
                                    {["Posts", "Creator"].map(type => (
                                        <div 
                                            key={type}
                                            onClick={() => setContentType(type)}
                                            style={{
                                                padding: '6px 16px',
                                                borderRadius: '4px',
                                                fontSize: '14px',
                                                fontWeight: '600',
                                                cursor: 'pointer',
                                                backgroundColor: contentType === type ? 'black' : '#e0e0e0',
                                                color: contentType === type ? 'white' : '#161823'
                                            }}
                                        >
                                            {type}
                                        </div>
                                    ))}
                                </div>
                                
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '5px', 
                                    padding: '6px 12px', backgroundColor: 'white', border: '1px solid #e0e0e0',
                                    borderRadius: '4px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer'
                                }}>
                                    All regions <BsChevronDown />
                                </div>
                            </div>

                            {/* Horizontal Categories */}
                            <div style={{display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '10px', scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                                {categories.map(cat => (
                                    <div 
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        style={{
                                            whiteSpace: 'nowrap',
                                            padding: '6px 12px',
                                            borderRadius: '4px',
                                            fontSize: '14px',
                                            fontWeight: activeCategory === cat ? '600' : '400',
                                            color: activeCategory === cat ? 'black' : '#888',
                                            backgroundColor: activeCategory === cat ? '#e8e8e8' : 'transparent',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        {cat}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ================= POSTS VIEW ================= */}
                        {contentType === 'Posts' && (
                            <div style={{padding: '0 40px 40px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px'}}>
                                {posts.map((post, index) => (
                                    <div key={post.id} style={{display: 'flex', flexDirection: 'column'}}>
                                        {/* Video Card */}
                                        <div style={{
                                            width: '100%', aspectRatio: '9/16', backgroundColor: 'black', borderRadius: '8px', 
                                            position: 'relative', marginBottom: '8px', overflow: 'hidden'
                                        }}>
                                            <img src={post.thumbnail} alt={post.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                                            
                                            {/* Rank Badge */}
                                            <div style={{
                                                position: 'absolute', top: 12, left: 12, 
                                                width: 24, height: 24, 
                                                backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : 'white',
                                                color: index < 3 ? 'white' : 'black',
                                                fontSize: '12px', fontWeight: 'bold',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                borderRadius: '4px', boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
                                            }}>
                                                {index + 1}
                                            </div>
                                            
                                            {/* Stats Overlay */}
                                            <div style={{
                                                position: 'absolute', bottom: 12, left: 12, 
                                                color: 'white', fontSize: '13px', fontWeight: '600',
                                                display: 'flex', gap: 12, textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                                            }}>
                                                <span style={{display: 'flex', alignItems: 'center', gap: 4}}><BsPlayFill size={16}/> {post.views}</span>
                                            </div>
                                        </div>
                                        
                                        {/* Caption */}
                                        <div style={{
                                            fontSize: '14px', fontWeight: '600', color: '#161823', marginBottom: '6px', 
                                            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.2'
                                        }}>
                                            {post.title}
                                        </div>
                                        
                                        {/* Author */}
                                        <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
                                            <img src={post.authorAvatar} style={{width: 20, height: 20, borderRadius: '50%'}} alt="" />
                                            <div style={{fontSize: '12px', color: '#888', fontWeight: 600}}>
                                                {post.author}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* ================= CREATOR VIEW ================= */}
                        {contentType === 'Creator' && (
                            <div style={{padding: '0 40px 40px 40px', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px'}}>
                                {creators.map((creator, index) => (
                                    <div key={creator.id} style={{
                                        backgroundColor: 'white', borderRadius: '8px', padding: '16px',
                                        boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column'
                                    }}>
                                        {/* Creator Header */}
                                        <div style={{display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px'}}>
                                            {/* Rank */}
                                            <div style={{
                                                width: 24, height: 24, 
                                                backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : '#f1f1f1',
                                                color: index < 3 ? 'white' : 'black',
                                                fontSize: '12px', fontWeight: 'bold',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                borderRadius: '4px'
                                            }}>
                                                {index + 1}
                                            </div>
                                            
                                            <img src={creator.avatar} style={{width: 48, height: 48, borderRadius: '50%'}} alt="" />
                                            
                                            <div style={{flex: 1}}>
                                                <div style={{fontSize: '15px', fontWeight: '700', color: '#161823'}}>{creator.name}</div>
                                                <div style={{fontSize: '12px', color: '#888', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '140px'}}>
                                                    {creator.bio}
                                                </div>
                                            </div>
                                            
                                            <div style={{textAlign: 'right'}}>
                                                <div style={{fontSize: '14px', fontWeight: '700', color: '#161823'}}>{creator.followers}</div>
                                                <div style={{fontSize: '12px', color: '#888'}}>Followers</div>
                                            </div>
                                        </div>
                                        
                                        {/* Videos Row */}
                                        <div style={{display: 'flex', gap: '8px', flex: 1}}>
                                            {creator.videos.map((vid, vidIdx) => (
                                                <div key={vidIdx} style={{
                                                    flex: 1, aspectRatio: '3/4', borderRadius: '4px', overflow: 'hidden', 
                                                    backgroundColor: 'black', position: 'relative'
                                                }}>
                                                    <img src={vid.thumbnail} style={{width: '100%', height: '100%', objectFit: 'cover'}} alt="" />
                                                    <div style={{
                                                        position: 'absolute', bottom: 4, left: 4, color: 'white', 
                                                        fontSize: '10px', fontWeight: '600', display: 'flex', alignItems: 'center', textShadow: '0 1px 2px rgba(0,0,0,0.8)'
                                                    }}>
                                                        <BsPlayFill size={10}/> {vid.views}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {/* --- RECOMMENDED TAB --- */}
                {activeTab === 'Recommended' && (
                    <div style={{padding: '24px 40px', backgroundColor: '#f8f8f8', flex: 1, display: 'flex', flexDirection: 'column'}}>
                         <div style={{display: 'flex', gap: '10px', marginBottom: '40px'}}>
                            {["Similar posts", "Followers viewed", "Similar creators"].map((filter) => (
                                <div 
                                    key={filter}
                                    onClick={() => setRecommendedFilter(filter)}
                                    style={{
                                        padding: '8px 16px',
                                        borderRadius: '4px',
                                        fontSize: '14px',
                                        fontWeight: '600',
                                        cursor: 'pointer',
                                        backgroundColor: recommendedFilter === filter ? 'black' : '#e0e0e0',
                                        color: recommendedFilter === filter ? 'white' : '#888'
                                    }}
                                >
                                    {filter}
                                </div>
                            ))}
                         </div>

                         <div style={{
                             flex: 1, 
                             display: 'flex', 
                             alignItems: 'center', 
                             justifyContent: 'center',
                             fontSize: '24px',
                             fontWeight: 'bold',
                             color: 'black'
                         }}>
                             No recommendations yet
                         </div>
                    </div>
                )}

                {/* --- MY INSPIRATIONS TAB --- */}
                {activeTab === 'My inspirations' && (
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8f8f8', paddingBottom: 100}}>
                        <h2 style={{fontSize: '24px', fontWeight: 'bold', marginBottom: '8px', color: '#161823'}}>No posts added yet</h2>
                        <p style={{fontSize: '16px', color: '#888888'}}>The posts you add to "My inspirations" will appear here.</p>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Inspirations;
