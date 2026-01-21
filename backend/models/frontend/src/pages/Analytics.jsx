import React, { useState, useEffect } from 'react';
import LeftSidebar from '../components/LeftSidebar';
import { AiOutlineInfoCircle, AiOutlineDownload } from "react-icons/ai";
import { BsChevronDown } from "react-icons/bs";

function Analytics() {
    const [isDesktop, setIsDesktop] = useState(window.innerWidth > 1000);

    const [activeTab, setActiveTab] = useState("Content"); // Overview, Content, Viewers, Followers
    const [activeSubTab, setActiveSubTab] = useState("Most likes"); // Most views, Most new viewers, Most likes, New followers
    const [showDownloadModal, setShowDownloadModal] = useState(false);
    const [downloadFormat, setDownloadFormat] = useState('XLSX');

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 1000);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const topTabs = ["Overview", "Content", "Viewers", "Followers"];
    const subTabs = ["Most views", "Most new viewers", "Most likes", "New followers"];

    return (
        <div style={{display: 'flex', flexDirection: 'row', width: '100%', height: '100%', backgroundColor: '#f4f4f4', overflow: 'hidden', fontFamily: 'Arial, sans-serif'}}>
            {isDesktop && <LeftSidebar />}
            
            <div style={{flex: 1, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', position: 'relative'}}>
                
                {/* Modal Overlay */}
                {showDownloadModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', 
                        backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, 
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <div style={{backgroundColor: 'white', borderRadius: '8px', padding: '24px', width: '400px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)'}}>
                            <h2 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '16px'}}>Download Followers data</h2>
                            <p style={{fontSize: '14px', marginBottom: '16px'}}>Select a file format:</p>
                            
                            <div style={{display: 'flex', gap: '20px', marginBottom: '30px'}}>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}} onClick={() => setDownloadFormat('XLSX')}>
                                    <div style={{
                                        width: '18px', height: '18px', borderRadius: '50%', border: downloadFormat === 'XLSX' ? '5px solid #fe2c55' : '1px solid #ccc',
                                        boxSizing: 'border-box'
                                    }}></div>
                                    <span style={{fontSize: '14px'}}>XLSX</span>
                                </div>
                                <div style={{display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer'}} onClick={() => setDownloadFormat('CSV')}>
                                     <div style={{
                                        width: '18px', height: '18px', borderRadius: '50%', border: downloadFormat === 'CSV' ? '5px solid #fe2c55' : '1px solid #ccc',
                                        boxSizing: 'border-box'
                                    }}></div>
                                    <span style={{fontSize: '14px'}}>CSV</span>
                                </div>
                            </div>

                            <div style={{display: 'flex', justifyContent: 'flex-end', gap: '12px'}}>
                                <button 
                                    onClick={() => setShowDownloadModal(false)}
                                    style={{padding: '8px 24px', border: '1px solid #ccc', borderRadius: '4px', backgroundColor: '#e0e0e0', fontSize: '14px', fontWeight: '600', cursor: 'pointer'}}
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={() => {
                                        alert(`Downloading ${activeTab} data as ${downloadFormat}...`);
                                        setShowDownloadModal(false);
                                    }}
                                    style={{padding: '8px 24px', border: 'none', borderRadius: '4px', backgroundColor: '#fe2c55', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer'}}
                                >
                                    Download
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Top Header Bar */}
                <div style={{
                    backgroundColor: 'white', 
                    padding: '15px 40px', 
                    borderBottom: '1px solid #e0e0e0', 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div style={{display: 'flex', gap: 30}}>
                        {topTabs.map(tab => (
                            <div 
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    fontSize: '16px', 
                                    fontWeight: activeTab === tab ? '600' : '400', 
                                    color: activeTab === tab ? 'black' : '#888', 
                                    cursor: 'pointer',
                                    position: 'relative',
                                    height: '30px' // explicit height for border positioning if needed, usually just padding
                                }}
                            >
                                {tab}
                                {activeTab === tab && <div style={{position: 'absolute', bottom: -16, left: 0, width: '100%', height: 3, backgroundColor: 'black'}}></div>}
                            </div>
                        ))}
                    </div>

                    <div style={{display: 'flex', gap: 15, alignItems: 'center'}}>
                         <div style={{fontSize: '14px', fontWeight: '500', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5}}>
                             Last 7 days <BsChevronDown size={12} />
                         </div>
                         <button 
                             onClick={() => setShowDownloadModal(true)}
                             style={{
                                 display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', border: '1px solid #ddd', 
                                 borderRadius: '4px', backgroundColor: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                             }}
                         >
                             <AiOutlineDownload /> Download data
                         </button>
                         <img src="https://i.pravatar.cc/150?u=dev" style={{width: 32, height: 32, borderRadius: '50%'}} alt="profile" />
                    </div>
                </div>

                {/* Main Content Area */}
                <div style={{padding: '30px 40px', flex: 1}}>
                    {activeTab === 'Content' && (
                        /* Content Tab (Existing) */
                        <div style={{backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', minHeight: '500px', display: 'flex', flexDirection: 'column'}}>
                            {/* ... Content code ... Reuse or ensure it wraps correctly if I replace the whole block ??? */}
                            {/* Actually, let's keep the existing logic structure simple. Pass the content conditionally. */}
                            {/* Since I am replacing the whole 'Main Content Area', I need to re-include the Content tab code or restructure. */}
                            {/* I'll rewrite the conditional blocks clearly. */}
                            
                            {/* Sub Tabs Header */}
                            <div style={{padding: '0 20px', borderBottom: '1px solid #f0f0f0'}}>
                                <div style={{display: 'flex', gap: 30}}>
                                    {subTabs.map(tab => (
                                        <div 
                                            key={tab}
                                            onClick={() => setActiveSubTab(tab)}
                                            style={{
                                                padding: '20px 0',
                                                fontSize: '14px',
                                                fontWeight: activeSubTab === tab ? '600' : '400',
                                                color: activeSubTab === tab ? 'black' : '#888',
                                                cursor: 'pointer',
                                                borderBottom: activeSubTab === tab ? '2px solid black' : '2px solid transparent'
                                            }}
                                        >
                                            {tab}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Table Header */}
                            <div style={{
                                display: 'grid', 
                                gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr', 
                                padding: '15px 20px', 
                                borderBottom: '1px solid #f0f0f0',
                                fontSize: '12px',
                                color: '#888',
                                textAlign: 'left'
                            }}>
                                <div>Posts</div>
                                <div>New likes in the last 7 days</div>
                                <div>All views</div>
                                <div>Posted on</div>
                                <div>Action</div>
                            </div>

                            {/* Empty State */}
                            <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#333'}}>
                                <div style={{fontSize: '16px', fontWeight: '600', marginBottom: '8px'}}>No top posts</div>
                                <div style={{fontSize: '14px', color: '#888'}}>Your posts haven't received an increase in likes during the selected period.</div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Viewers' && (
                        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
                            {/* Top Cards Section */}
                            <div style={{display: 'flex', gap: 20}}>
                                {/* Total Viewers Card */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                                    <h3 style={{fontSize: 14, fontWeight: 600, marginBottom: 5}}>Total viewers</h3>
                                    <div style={{fontSize: 24, fontWeight: 'bold', color: '#fe2c55'}}>0</div>
                                    <div style={{fontSize: 12, color: '#888'}}>0 (--)</div>
                                    {/* Mock Chart Line */}
                                    <div style={{marginTop: 40, width: '100%', height: '1px', backgroundColor: '#eee', position: 'relative'}}>
                                         <div style={{position: 'absolute', bottom: -20, left: 0, fontSize: 10, color: '#aaa'}}>Jan 28</div>
                                         <div style={{position: 'absolute', bottom: -20, right: 0, fontSize: 10, color: '#aaa'}}>Feb 3</div>
                                    </div>
                                </div>
                                {/* New Viewers Card */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                                    <h3 style={{fontSize: 14, fontWeight: 600, marginBottom: 5}}>New viewers</h3>
                                    <div style={{fontSize: 24, fontWeight: 'bold'}}>0</div>
                                    <div style={{fontSize: 12, color: '#888'}}>0 (--)</div>
                                </div>
                            </div>

                            {/* Middle Section */}
                            <div style={{display: 'flex', gap: 20}}>
                                {/* Most Active Times */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', minHeight: '300px'}}>
                                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 20}}>
                                        <h3 style={{fontSize: 16, fontWeight: 'bold'}}>Most active times <AiOutlineInfoCircle /></h3>
                                        <div style={{display: 'flex', backgroundColor: '#f0f0f0', borderRadius: 4, padding: 2}}>
                                            <div style={{padding: '4px 12px', backgroundColor: 'white', borderRadius: 2, fontSize: 12, fontWeight: 600, boxShadow: '0 1px 2px rgba(0,0,0,0.1)'}}>Hour</div>
                                            <div style={{padding: '4px 12px', fontSize: 12, color: '#888', cursor: 'pointer'}}>Day</div>
                                        </div>
                                    </div>
                                    {/* Mock Bar Chart */}
                                    <div style={{height: 200, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: 2}}>
                                        {[...Array(24)].map((_, i) => (
                                            <div key={i} style={{flex: 1, backgroundColor: '#e0e0e0', height: `${Math.random() * 80 + 10}%`, borderRadius: '2px 2px 0 0'}}></div>
                                        ))}
                                    </div>
                                    <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 10, color: '#aaa'}}>
                                        <span>12AM</span>
                                        <span>12PM</span>
                                        <span>11PM</span>
                                    </div>
                                </div>

                                <div style={{flex: 0.8, display: 'flex', flexDirection: 'column', gap: 20}}>
                                    {/* Creators your viewers also watched */}
                                    <div style={{backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'}}>
                                        <h3 style={{fontSize: 14, fontWeight: 'bold'}}>Creators your viewers also watched <AiOutlineInfoCircle /></h3>
                                        <div style={{height: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888', fontSize: 12}}>No data available</div>
                                    </div>

                                    {/* Gender */}
                                    <div style={{backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', flex: 1}}>
                                        <h3 style={{fontSize: 14, fontWeight: 'bold', marginBottom: 20}}>Gender</h3>
                                        <div style={{textAlign: 'center', fontSize: 12, color: '#666', marginBottom: 15}}>You'll be able to see this information once there's enough data for analysis.</div>
                                        <div style={{height: 100, borderRadius: '50%', border: '10px solid #eee', width: 100, margin: '0 auto', borderTopColor: '#ccc'}}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'Followers' && (
                        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
                            {/* Insight Banner */}
                            <div style={{backgroundColor: '#fff1e5', padding: '12px 20px', borderRadius: '4px', fontSize: '13px', color: '#e35600', display: 'flex', alignItems: 'center', gap: 10}}>
                                <AiOutlineInfoCircle size={16}/> Get more insights once you reach 100 followers
                            </div>

                            {/* Top Cards Section */}
                            <div style={{display: 'flex', gap: 20}}>
                                {/* Total Followers Card */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                                    <h3 style={{fontSize: 14, fontWeight: 600, marginBottom: 5}}>Total followers</h3>
                                    <div style={{fontSize: 24, fontWeight: 'bold', color: '#161823'}}>0</div>
                                    <div style={{fontSize: 12, color: '#888'}}>All time</div>
                                </div>
                                {/* Net Followers Card */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '250px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                                    <h3 style={{fontSize: 14, fontWeight: 600, marginBottom: 5}}>Net followers</h3>
                                    <div style={{fontSize: 24, fontWeight: 'bold', color: '#161823'}}>0</div>
                                    <div style={{fontSize: 12, color: '#888', display: 'flex', alignItems: 'center', gap: 4}}>
                                        <span style={{color: '#007aff', fontWeight: 'bold'}}>+0</span> (--)
                                    </div>
                                    {/* Mock Chart Line */}
                                    <div style={{marginTop: 40, width: '100%', height: '1px', backgroundColor: '#eee', position: 'relative'}}>
                                         <div style={{position: 'absolute', bottom: -20, left: 0, fontSize: 10, color: '#aaa'}}>Jan 28</div>
                                         <div style={{position: 'absolute', bottom: -20, right: 0, fontSize: 10, color: '#aaa'}}>Feb 3</div>
                                    </div>
                                </div>
                            </div>

                            {/* Middle Section */}
                            <div style={{display: 'flex', gap: 20}}>
                                {/* Gender */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '300px'}}>
                                    <h3 style={{fontSize: 16, fontWeight: 'bold', marginBottom: 20}}>Gender</h3>
                                    <div style={{marginTop: 20, textAlign: 'center', fontSize: 12, color: '#666', marginBottom: 25}}>Get more insights once you reach 100 followers</div>
                                    <div style={{height: 120, borderRadius: '50%', border: '12px solid #eee', width: 120, margin: '0 auto', borderTopColor: '#ccc'}}></div>
                                </div>

                                {/* Most Active Times */}
                                <div style={{flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', height: '300px'}}>
                                    <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: 20}}>
                                        <h3 style={{fontSize: 16, fontWeight: 'bold'}}>Most active times <AiOutlineInfoCircle /></h3>
                                        <div style={{display: 'flex', backgroundColor: '#f0f0f0', borderRadius: 4, padding: 2}}>
                                            <div style={{padding: '4px 12px', backgroundColor: 'white', borderRadius: 2, fontSize: 12, fontWeight: 600, boxShadow: '0 1px 2px rgba(0,0,0,0.1)'}}>Hour</div>
                                            <div style={{padding: '4px 12px', fontSize: 12, color: '#888', cursor: 'pointer'}}>Day</div>
                                        </div>
                                    </div>
                                    <div style={{marginTop: 10, textAlign: 'left', fontSize: 12, color: '#666', marginBottom: 15}}>Get more insights once you reach 100 followers</div>
                                    {/* Placeholder Lines */}
                                    <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 30}}>
                                        <div style={{height: 1, width: '100%', backgroundColor: '#eee'}}></div>
                                        <div style={{height: 1, width: '100%', backgroundColor: '#eee'}}></div>
                                        <div style={{height: 1, width: '100%', backgroundColor: '#eee'}}></div>
                                        <div style={{height: 1, width: '80%', backgroundColor: '#ccc'}}></div>
                                    </div>
                                </div>
                            </div>

                            {/* Age Section */}
                            <div style={{backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)'}}>
                                <h3 style={{fontSize: 16, fontWeight: 'bold', marginBottom: 10}}>Age</h3>
                                <div style={{fontSize: 12, color: '#666'}}>Get more insights once you reach 100 followers</div>
                            </div>

                        </div>
                    )}
                    
                    <div style={{marginTop: 20, display: 'flex', justifyContent: 'center', color: '#888', fontSize: '12px', gap: 5}}>
                         <AiOutlineInfoCircle /> Data is updated daily.
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
