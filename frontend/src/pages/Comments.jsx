import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { AiOutlineSearch } from "react-icons/ai";
import { BsFilter } from "react-icons/bs";
import axios from '../axios'; 
import { useNavigate } from 'react-router-dom';

function Comments() {
    const navigate = useNavigate();
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        async function fetchComments() {
             try {
                 const { data } = await axios.get('/v1/comments/received');
                 setComments(data);
             } catch (error) {
                 console.error("Failed to fetch comments", error);
             } finally {
                 setLoading(false);
             }
        }
        fetchComments();
    }, []);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

const filters = ["All comments", "Posted by all", "Follower count", "Comment date"];

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', backgroundColor: '#f8f8f8', overflow: 'hidden', fontFamily: 'Arial, sans-serif'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column'}}>
                
                {/* Header */}
                <div style={{
                    backgroundColor: 'white', 
                    padding: '15px 40px', 
                    borderBottom: '1px solid #e0e0e0', 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    height: '60px'
                }}>
                    <div style={{fontSize: '18px', fontWeight: 'bold'}}>Comments</div>
                    <img 
                        src={JSON.parse(localStorage.getItem('user') || '{}').avatar || "https://i.pravatar.cc/150?u=dev"} 
                        style={{width: 32, height: 32, borderRadius: '50%', cursor: 'pointer'}} 
                        alt="profile" 
                        onClick={() => navigate('/profile')}
                    />
                </div>

                {/* Filters Bar */}
                <div style={{padding: '20px 40px', display: 'flex', gap: '15px', alignItems: 'center'}}>
                    {filters.map(filter => (
                        <div key={filter} style={{
                            display: 'flex', alignItems: 'center', gap: '5px', 
                            padding: '8px 12px', backgroundColor: 'white', 
                            borderRadius: '4px', fontSize: '14px', fontWeight: '500', 
                            color: '#161823', cursor: 'pointer', border: '1px solid transparent',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                        }}>
                            <BsFilter size={16} /> {filter}
                        </div>
                    ))}
                    
                    <div style={{flex: 1}}></div>

                    <div style={{
                        display: 'flex', alignItems: 'center', backgroundColor: 'white', 
                        padding: '8px 12px', borderRadius: '4px', width: '300px',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}>
                        <AiOutlineSearch size={18} color="#888" style={{marginRight: '8px'}} />
                        <input 
                            type="text" 
                            placeholder="Search for comment or username" 
                            style={{border: 'none', outline: 'none', width: '100%', fontSize: '14px'}}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Main Content - Empty State */}
                {/* Main Content */}
                <div style={{flex: 1, padding: '0 40px 40px 40px', overflowY: 'auto'}}>
                    {loading ? (
                         <div style={{textAlign: 'center', padding: 40}}>Loading comments...</div>
                    ) : comments.length === 0 ? (
                        <div style={{
                            backgroundColor: 'white', height: '400px', borderRadius: '8px', 
                            boxShadow: '0 1px 2px rgba(0,0,0,0.05)', display: 'flex', 
                            flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <div style={{
                                width: '120px', height: '80px', backgroundColor: '#f1f1f2', 
                                marginBottom: '20px', borderRadius: '4px', display: 'flex', 
                                alignItems: 'center', justifyContent: 'center'
                            }}>
                                 <div style={{width: '60px', height: '40px', border: '2px dashed #d0d0d5', borderRadius: '4px'}}></div>
                            </div>
                            <div style={{fontSize: '14px', color: '#888'}}>No comments yet</div>
                        </div>
                    ) : (
                        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
                             {comments.filter(c => c.text.toLowerCase().includes(searchTerm.toLowerCase()) || c.user?.username.toLowerCase().includes(searchTerm.toLowerCase())).map(comment => (
                                 <div key={comment._id} style={{
                                     backgroundColor: 'white', padding: '15px', borderRadius: '8px',
                                     display: 'flex', gap: '15px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                                     alignItems: 'flex-start'
                                 }}>
                                      <img 
                                        src={comment.user?.avatar || "https://i.pravatar.cc/150"} 
                                        style={{width: 40, height: 40, borderRadius: '50%', objectFit: 'cover'}} 
                                        alt="user"
                                      />
                                      <div style={{flex: 1}}>
                                          <div style={{display: 'flex', justifyContent: 'space-between'}}>
                                              <span style={{fontWeight: 'bold', fontSize: '15px'}}>{comment.user?.username || 'User'}</span>
                                              <span style={{fontSize: '12px', color: '#888'}}>{new Date(comment.createdAt).toLocaleDateString()}</span>
                                          </div>
                                          <div style={{fontSize: '14px', marginTop: '4px', color: '#161823'}}>{comment.text}</div>
                                          <div style={{fontSize: '12px', color: '#888', marginTop: '8px'}}>Reply</div>
                                      </div>
                                      {/* Context: Video Thumbnail */}
                                      {comment.post && (
                                          <div style={{width: 40, height: 50, backgroundColor: 'black', borderRadius: 4, overflow: 'hidden'}}>
                                               {comment.post.params?.videoUrl || comment.post.url ? (
                                                  <video src={comment.post.url || comment.post.videoUrl} style={{width: '100%', height: '100%', objectFit: 'cover'}} muted />
                                               ) : null}
                                          </div>
                                      )}
                                 </div>
                             ))}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Comments;
