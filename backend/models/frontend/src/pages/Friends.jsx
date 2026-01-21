import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsCheckCircleFill } from 'react-icons/bs';

function Friends() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const friendsList = [
        { name: "Alice Wonderland", username: "alicew", img: "https://i.pravatar.cc/150?u=alice" },
        { name: "Bob Builder", username: "bob_builds", img: "https://i.pravatar.cc/150?u=bob" },
        { name: "Charlie Chaplin", username: "charlie_chap", img: "https://i.pravatar.cc/150?u=charlie" },
        { name: "David Beckham", username: "davidbeckham", img: "https://i.pravatar.cc/150?u=david" },
        // ... recycling some following data or new ones
        { name: "Eve Polastri", username: "eve_killing_eve", img: "https://i.pravatar.cc/150?u=eve" },
    ];
    // reusing the layout exactly

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', backgroundColor: 'black', color: 'white', overflow: 'hidden'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', padding: '40px', display: 'flex', justifyContent: 'center'}}>
                <div style={{
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
                    gap: '20px', 
                    width: '100%', 
                    maxWidth: '1200px'
                }}>
                    {friendsList.map((user, index) => (
                        <div key={index} style={{
                            backgroundColor: '#161823', 
                            borderRadius: '8px', 
                            padding: '20px', 
                            display: 'flex', 
                            flexDirection: 'column', 
                            alignItems: 'center', 
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'transform 0.2s',
                            border: '1px solid #222'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <img 
                                src={user.img} 
                                alt={user.name} 
                                style={{
                                    width: '80px', 
                                    height: '80px', 
                                    borderRadius: '50%', 
                                    objectFit: 'cover', 
                                    marginBottom: '15px'
                                }} 
                            />
                            <div style={{fontSize: '17px', fontWeight: '700', marginBottom: '5px', textAlign: 'center'}}>
                                {user.name}
                            </div>
                            <div style={{fontSize: '13px', color: '#888', display: 'flex', alignItems: 'center', gap: '4px'}}>
                                {user.username} <BsCheckCircleFill color="#20D5EC" size={12} />
                            </div>
                            
                            <button style={{
                                marginTop: '20px',
                                padding: '10px 40px',
                                backgroundColor: '#fe2c55', // keeping pink or maybe grey for friends? sticking to pink (primary)
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                fontWeight: '600',
                                fontSize: '15px',
                                cursor: 'pointer',
                                width: '100%'
                            }}>
                                Friends
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Friends;
