import React from 'react';
import { FaPlay, FaStop, FaExpand, FaCompress } from 'react-icons/fa';

const Header = ({ isPlaying, onTogglePlay, bpm, onBpmChange, isFullscreen, onToggleFullscreen }) => {
    return (
        <header className="header">
            <h1 style={{ marginRight: '20px' }}>RHYTHM<span className="accent">FORGE</span></h1>
            <div className="controls">
                <button
                    className={`play-btn ${isPlaying ? 'active' : ''}`}
                    onClick={onTogglePlay}
                >
                    {isPlaying ? <FaStop /> : <FaPlay />}
                </button>

                <div className="bpm-control">
                    <label>BPM</label>
                    <input
                        type="range"
                        min="60"
                        max="200"
                        value={bpm}
                        onChange={onBpmChange}
                    />
                    <span className="bpm-display">{bpm}</span>
                </div>

                <button
                    className={`fullscreen-btn ${isFullscreen ? 'active' : ''}`}
                    onClick={onToggleFullscreen}
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <FaCompress /> : <FaExpand />}
                </button>
            </div>
        </header>
    );
};

export default Header;
