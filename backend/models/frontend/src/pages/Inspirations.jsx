import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsChevronDown, BsPlayFill, BsHeartFill } from "react-icons/bs";

function Inspirations() {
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

    // Mock Data
    const videos = Array(10).fill(null).map((_, i) => ({
        id: i + 1,
        title: i % 3 === 0 ? "Funny cat video #viral" : "Amazing landscape view",
        author: i % 3 === 0 ? "cat_lover" : "travel_addict",
        views: (Math.random() * 100).toFixed(1) + "M",
        likes: (Math.random() * 10).toFixed(1) + "M"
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
                     <img src="https://i.pravatar.cc/150?u=dev" style={{width: 32, height: 32, borderRadius: '50%'}} alt="profile" />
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
                                {/* Gradient or More button could go here */}
                            </div>
                        </div>

                        {/* Content Grid */}
                        <div style={{padding: '0 40px 40px 40px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px'}}>
                            {videos.map((video, index) => (
                                <div key={video.id} style={{display: 'flex', flexDirection: 'column'}}>
                                    <div style={{
                                        width: '100%', aspectRatio: '0.75', backgroundColor: '#e0e0e0', borderRadius: '4px', 
                                        position: 'relative', marginBottom: '8px'
                                    }}>
                                        {/* Rank Badge */}
                                        <div style={{
                                            position: 'absolute', top: 10, left: 10, 
                                            width: 20, height: 24, 
                                            backgroundColor: index === 0 ? '#ffd700' : index === 1 ? '#c0c0c0' : index === 2 ? '#cd7f32' : 'white',
                                            color: index < 3 ? 'white' : 'black',
                                            fontSize: '12px', fontWeight: 'bold',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            borderRadius: '2px', boxShadow: '0 1px 2px rgba(0,0,0,0.2)'
                                        }}>
                                            {index + 1}
                                        </div>
                                        
                                        {/* Stats Overlay */}
                                        <div style={{
                                            position: 'absolute', bottom: 10, left: 10, 
                                            color: 'white', fontSize: '12px', fontWeight: '600',
                                            display: 'flex', gap: 10, textShadow: '0 1px 2px rgba(0,0,0,0.5)'
                                        }}>
                                            <span style={{display: 'flex', alignItems: 'center', gap: 4}}><BsPlayFill size={16}/> {video.views}</span>
                                            <span style={{display: 'flex', alignItems: 'center', gap: 4}}><BsHeartFill size={12}/> {video.likes}</span>
                                        </div>
                                    </div>
                                    
                                    <div style={{fontSize: '14px', fontWeight: '600', lineHeight: '1.4', marginBottom: '4px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>
                                        {video.title}
                                    </div>
                                    <div style={{fontSize: '12px', color: '#888'}}>
                                        {video.author}
                                    </div>
                                </div>
                            ))}
                        </div>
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
