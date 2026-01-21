import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsPlayFill } from 'react-icons/bs';
import axios from '../axios';

function Explore() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [activeCategory, setActiveCategory] = useState('All');
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const categories = ["All", "Singing & Dancing", "Comedy", "Sports", "Anime & Comics", "Relationship", "Shows", "Lipsync", "Daily Life", "Beauty Care", "Gaming", "Society", "Outdoors"];

    useEffect(() => {
        async function fetchExplorePosts() {
            try {
                const { data } = await axios.get('/v1/posts');
                setPosts(data);
            } catch (error) {
                console.error("Failed to fetch explore posts", error);
            }
        }
        fetchExplorePosts();
    }, []);

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', backgroundColor: 'black', color: 'white', overflow: 'hidden'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', padding: '20px'}}>
                {/* Section 1: Trending Today */}
                 <div style={{marginBottom: 30}}>
                    <h2 style={{fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#eee'}}>Trending today</h2>
                    <div style={{display: 'flex', gap: 15, overflowX: 'auto', paddingBottom: 10, scrollbarWidth: 'none'}}>
                        {[1,2,3,4].map(i => (
                             <div key={i} style={{minWidth: 220, height: 130, backgroundColor: '#222', borderRadius: 8, position: 'relative', overflow: 'hidden', cursor: 'pointer', border: '1px solid #333'}}>
                                <div style={{position: 'absolute', bottom: 10, left: 10, fontSize: 16, fontWeight: 'bold', zIndex: 2}}>#{['dance','comedy','sports','music'][i%4]}_trend</div>
                                <div style={{position: 'absolute', top: 10, right: 10, fontSize: 12, color: '#aaa'}}>1.{i}B views</div>
                             </div>
                        ))}
                    </div>
                 </div>

                 {/* Section 2: You may like (Categories + Grid) */}
                 <div>
                    <h2 style={{fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#eee'}}>You may like</h2>
                    
                    {/* Categories */}
                    <div style={{display: 'flex', gap: 12, overflowX: 'auto', marginBottom: 20, paddingBottom: 5, scrollbarWidth: 'none'}}>
                        {categories.map(cat => (
                            <button 
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    padding: '8px 16px', 
                                    borderRadius: 4, 
                                    border: 'none', 
                                    backgroundColor: activeCategory === cat ? 'white' : '#222', 
                                    color: activeCategory === cat ? 'black' : '#ccc',
                                    fontWeight: 600,
                                    fontSize: 14,
                                    whiteSpace: 'nowrap',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Video Grid */}
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16}}>
                        {posts.map(post => (
                            <div key={post._id} style={{aspectRatio: '0.7', backgroundColor: '#111', borderRadius: 8, overflow: 'hidden', position: 'relative', cursor: 'pointer'}}>
                                <video 
                                    src={post.videoUrl || post.url} 
                                    style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                    muted
                                    onMouseOver={e => e.target.play()}
                                    onMouseOut={e => {e.target.pause(); e.target.currentTime=0;}}
                                />
                                
                                <div style={{position: 'absolute', bottom: 40, left: 8, fontSize: 14, fontWeight: '600', textShadow: '0 1px 2px rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center'}}>
                                     <BsPlayFill /> {post.likes ? post.likes.length : 0}
                                </div>

                                <div style={{position: 'absolute', bottom: 0, left: 0, width: '100%', padding: '8px 8px', background: 'linear-gradient(transparent, rgba(0,0,0,0.8))', display: 'flex', alignItems: 'center', gap: 6}}>
                                     <img src={post.user?.avatar || "https://i.pravatar.cc/150?u=anon"} style={{width: 24, height: 24, borderRadius: '50%'}} alt="u" />
                                     <span style={{fontSize: 12, color: '#eee', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{post.user?.username || 'User'}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                 </div>
            </div>
        </div>
    );
}

export default Explore;
