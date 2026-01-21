import React, { useState, useEffect, useRef } from 'react';
import './VideoEditorModal.css';
import { AiOutlineClose, AiOutlineScissor, AiOutlineBgColors } from 'react-icons/ai';

const FILTERS = [
    { name: 'Normal', value: 'none' },
    { name: 'Warm', value: 'sepia(0.3) saturate(1.4)' },
    { name: 'Cool', value: 'hue-rotate(180deg) saturate(0.8)' },
    { name: 'Vivid', value: 'saturate(2) contrast(1.1)' },
    { name: 'Mono', value: 'grayscale(1) contrast(1.2)' },
    { name: 'Vintage', value: 'sepia(0.6) contrast(1.1) brightness(0.9)' },
];

const VideoEditorModal = ({ isOpen, onClose, videoFile, initialFilter, onSave }) => {
    const [activeTab, setActiveTab] = useState('filters');
    const [selectedFilter, setSelectedFilter] = useState(initialFilter || 'none');
    const videoRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            setSelectedFilter(initialFilter || 'none');
        }
    }, [isOpen, initialFilter]);

    if (!isOpen || !videoFile) return null;

    const handleSave = () => {
        onSave(selectedFilter);
        onClose();
    };

    return (
        <div className="video-editor-overlay">
            <div className="video-editor-container">
                {/* Header */}
                <div className="editor-header">
                    <span className="editor-title">Edit Video</span>
                    <button className="editor-close-btn" onClick={onClose}><AiOutlineClose/></button>
                </div>

                {/* Body */}
                <div className="editor-body">
                    
                    {/* Preview Area */}
                    <div className="editor-preview-area">
                        <video 
                            ref={videoRef}
                            src={URL.createObjectURL(videoFile)}
                            className="editor-video-preview"
                            style={{ filter: selectedFilter }}
                            autoPlay
                            loop
                            muted
                            controls
                        />
                    </div>

                    {/* Sidebar */}
                    <div className="editor-controls-sidebar">
                        <div className="editor-tabs">
                            <div 
                                className={`editor-tab ${activeTab === 'filters' ? 'active' : ''}`}
                                onClick={() => setActiveTab('filters')}
                            >
                                <AiOutlineBgColors style={{marginRight:6, verticalAlign:-2}}/> Filters
                            </div>
                            <div 
                                className={`editor-tab ${activeTab === 'trim' ? 'active' : ''}`}
                                onClick={() => setActiveTab('trim')}
                            >
                                <AiOutlineScissor style={{marginRight:6, verticalAlign:-2}}/> Split
                            </div>
                        </div>

                        <div className="editor-tools-panel">
                            {activeTab === 'filters' && (
                                <div className="filter-grid">
                                    {FILTERS.map((f) => (
                                        <div 
                                            key={f.name} 
                                            className={`filter-option ${selectedFilter === f.value ? 'active' : ''}`}
                                            onClick={() => setSelectedFilter(f.value)}
                                        >
                                            <div className="filter-preview-box">
                                                <div 
                                                    style={{
                                                        width: '100%', height:'100%', 
                                                        background: 'linear-gradient(45deg, #FF0050, #00F2EA)',
                                                        filter: f.value
                                                    }}
                                                ></div>
                                            </div>
                                            <div className="filter-name">{f.name}</div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {activeTab === 'trim' && (
                                <div className="trim-tool">
                                    <p style={{marginBottom:10, fontSize:13, color:'#888'}}>Trim functionality is visual-only in this demo.</p>
                                    <div className="trim-track">
                                        <div className="trim-bar"></div>
                                    </div>
                                    <div style={{marginTop:20, textAlign:'center', color:'#555', fontSize:12}}>
                                        00:00 - 00:15
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="editor-footer">
                            <button className="btn-editor-cancel" onClick={onClose}>Cancel</button>
                            <button className="btn-editor-save" onClick={handleSave}>Save changes</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoEditorModal;
