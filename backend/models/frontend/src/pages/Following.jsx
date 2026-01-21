import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { BsCheckCircleFill } from 'react-icons/bs';

function Following() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const followingList = [
        { name: "Ed Sheeran", username: "edsheeran", img: "https://i.pravatar.cc/150?u=ed" },
        { name: "David Beckham", username: "davidbeckham", img: "https://i.pravatar.cc/150?u=david" },
        { name: "BOOBA", username: "boobaofficial", img: "https://i.pravatar.cc/150?u=booba" },
        { name: "Victoria Beckham", username: "victoriabeckham", img: "https://i.pravatar.cc/150?u=vic" },
        { name: "Aya Nakamura", username: "ayanakamura", img: "https://i.pravatar.cc/150?u=aya" },
        { name: "David Guetta", username: "davidguetta", img: "https://i.pravatar.cc/150?u=guetta" },
        { name: "Rammstein", username: "rammstein", img: "https://i.pravatar.cc/150?u=ram" },
        { name: "Charles Leclerc", username: "charlesleclerc", img: "https://i.pravatar.cc/150?u=charles" },
        { name: "BLACK M", username: "blackm", img: "https://i.pravatar.cc/150?u=blackm" },
        { name: "SEXION D'ASSAUT", username: "sexiondassaut", img: "https://i.pravatar.cc/150?u=sexion" },
        { name: "Bigflo et Oli", username: "bigfloetoli_officiel", img: "https://i.pravatar.cc/150?u=bigflo" },
        { name: "DJ Snake", username: "djsnake", img: "https://i.pravatar.cc/150?u=snake" },
        { name: "Aurelien Tchouameni", username: "aurelientchoum", img: "https://i.pravatar.cc/150?u=aurelien" },
        { name: "Ninho", username: "ninhosdt", img: "https://i.pravatar.cc/150?u=ninho" },
        { name: "Patrice Evra", username: "patriceevra", img: "https://i.pravatar.cc/150?u=patrice" },
        { name: "Daft Punk", username: "daftpunk", img: "https://i.pravatar.cc/150?u=daft" },
        { name: "Gims", username: "gims_off", img: "https://i.pravatar.cc/150?u=gims" },
        { name: "Stromae", username: "stromae", img: "https://i.pravatar.cc/150?u=stromae" },
        { name: "Keen'V", username: "keenvofficiel", img: "https://i.pravatar.cc/150?u=keen" },
        { name: "Niska", username: "niska_officiel", img: "https://i.pravatar.cc/150?u=niska" },
    ];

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
                    {followingList.map((user, index) => (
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
                                backgroundColor: '#FE2C55',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                fontWeight: '600',
                                fontSize: '15px',
                                cursor: 'pointer',
                                width: '100%'
                            }}>
                                Following
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Following;
