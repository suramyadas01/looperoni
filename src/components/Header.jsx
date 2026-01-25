import React from 'react';
import { FaPlay, FaStop, FaExpand, FaCompress, FaMusic } from 'react-icons/fa';
import { MUSICAL_KEYS } from '../constants';

const Header = ({
    isPlaying,
    onTogglePlay,
    bpm,
    onBpmChange,
    isFullscreen,
    onToggleFullscreen,
    currentKey,
    onKeyChange
}) => {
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

                <div className="key-control">
                    <FaMusic className="key-icon" title="Musical Key" />
                    <select
                        value={currentKey}
                        onChange={onKeyChange}
                        className="key-selector"
                    >
                        {MUSICAL_KEYS.map(k => (
                            <option key={k} value={k}>{k}</option>
                        ))}
                    </select>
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
