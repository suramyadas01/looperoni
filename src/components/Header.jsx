import React from 'react';
import { FaPlay, FaStop, FaExpand, FaCompress, FaMusic, FaEraser, FaBars, FaTimes } from 'react-icons/fa';
import { GiMetronome } from 'react-icons/gi';
import { MUSICAL_KEYS } from '../constants';

const Header = ({
    isPlaying,
    onTogglePlay,
    bpm,
    onBpmChange,
    isFullscreen,
    onToggleFullscreen,
    currentKey,
    onKeyChange,
    onClearSequence,
    metronomeEnabled,
    onToggleMetronome,
    mobileMenuOpen,
    onToggleMobileMenu
}) => {
    return (
        <header className="header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <h1 style={{ margin: 0 }}>looper<span className="accent">oni</span></h1>
                <span className="beta-badge">BETA</span>
            </div>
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
                    className={`metronome-btn ${metronomeEnabled ? 'active' : ''}`}
                    onClick={onToggleMetronome}
                    title={metronomeEnabled ? "Disable Metronome" : "Enable Metronome"}
                >
                    <GiMetronome />
                </button>

                <button
                    className="clear-btn"
                    onClick={onClearSequence}
                    title="Clear all sequences"
                >
                    <FaEraser />
                </button>

                <button
                    className={`fullscreen-btn ${isFullscreen ? 'active' : ''}`}
                    onClick={onToggleFullscreen}
                    title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                    {isFullscreen ? <FaCompress /> : <FaExpand />}
                </button>

                <button
                    className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
                    onClick={onToggleMobileMenu}
                    title={mobileMenuOpen ? "Close Loop Library" : "Open Loop Library"}
                >
                    {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
        </header>
    );
};

export default Header;
