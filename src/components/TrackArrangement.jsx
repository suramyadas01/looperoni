import React, { useState, useRef, useEffect } from 'react';
import { PRESETS } from '../constants';
import { FaPlus, FaTrash, FaPlay, FaStop } from 'react-icons/fa';

const TrackArrangement = ({
    customPresets,
    onPlayTrack,
    currentlyPlaying,
    fixedBpm
}) => {
    const [tracks, setTracks] = useState([
        { id: 1, name: 'Track 1', blocks: [] },
        { id: 2, name: 'Track 2', blocks: [] },
        { id: 3, name: 'Track 3', blocks: [] },
    ]);
    const [draggedPreset, setDraggedPreset] = useState(null);
    const [draggedBlock, setDraggedBlock] = useState(null);
    const [showPresetLibrary, setShowPresetLibrary] = useState(true);

    const allPresets = { ...PRESETS, ...customPresets };
    const presetNames = Object.keys(allPresets);

    // Calculate timeline parameters
    const barWidth = 100; // pixels per bar (16 steps)
    const totalBars = 32; // Total bars in timeline
    const timelineWidth = barWidth * totalBars;

    const handlePresetDragStart = (e, presetName) => {
        setDraggedPreset(presetName);
        e.dataTransfer.effectAllowed = 'copy';
    };

    const handleBlockDragStart = (e, trackId, blockId) => {
        setDraggedBlock({ trackId, blockId });
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleTrackDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = draggedPreset ? 'copy' : 'move';
    };

    const handleTrackDrop = (e, trackId) => {
        e.preventDefault();

        if (draggedPreset) {
            // Dropping a preset from library
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const position = Math.floor(x / barWidth); // Position in bars

            const newBlock = {
                id: Date.now(),
                presetName: draggedPreset,
                position: position,
                duration: 1 // bars
            };

            setTracks(tracks.map(track =>
                track.id === trackId
                    ? { ...track, blocks: [...track.blocks, newBlock] }
                    : track
            ));
            setDraggedPreset(null);
        } else if (draggedBlock) {
            // Moving existing block
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const newPosition = Math.floor(x / barWidth);

            // Remove from old track
            const oldTrack = tracks.find(t => t.id === draggedBlock.trackId);
            const block = oldTrack.blocks.find(b => b.id === draggedBlock.blockId);

            setTracks(tracks.map(track => {
                if (track.id === draggedBlock.trackId) {
                    return { ...track, blocks: track.blocks.filter(b => b.id !== draggedBlock.blockId) };
                }
                if (track.id === trackId) {
                    return { ...track, blocks: [...track.blocks, { ...block, position: newPosition }] };
                }
                return track;
            }));
            setDraggedBlock(null);
        }
    };

    const handleRemoveBlock = (trackId, blockId) => {
        setTracks(tracks.map(track =>
            track.id === trackId
                ? { ...track, blocks: track.blocks.filter(b => b.id !== blockId) }
                : track
        ));
    };

    const handleDurationChange = (trackId, blockId, newDuration) => {
        setTracks(tracks.map(track =>
            track.id === trackId
                ? {
                    ...track,
                    blocks: track.blocks.map(b =>
                        b.id === blockId ? { ...b, duration: parseInt(newDuration) } : b
                    )
                }
                : track
        ));
    };

    const handleAddTrack = () => {
        const newId = Math.max(...tracks.map(t => t.id)) + 1;
        setTracks([...tracks, { id: newId, name: `Track ${newId}`, blocks: [] }]);
    };

    const handleRemoveTrack = (trackId) => {
        if (tracks.length > 1) {
            setTracks(tracks.filter(t => t.id !== trackId));
        }
    };

    const getAllBlocks = () => {
        // Flatten all blocks from all tracks and sort by position
        const allBlocks = [];
        tracks.forEach(track => {
            track.blocks.forEach(block => {
                allBlocks.push({
                    ...block,
                    trackId: track.id
                });
            });
        });
        return allBlocks.sort((a, b) => a.position - b.position);
    };

    const getTotalDuration = () => {
        const blocks = getAllBlocks();
        if (blocks.length === 0) return 0;
        const lastBlock = blocks.reduce((max, block) =>
            (block.position + block.duration) > max ? (block.position + block.duration) : max, 0
        );
        const loopDuration = (60 / fixedBpm) * 4; // Duration of one bar in seconds
        return (lastBlock * loopDuration).toFixed(1);
    };

    return (
        <div className="arranger-view">
            <div className="arranger-header">
                <div className="header-info">
                    <h2>ARRANGER</h2>
                    <div className="arranger-stats">
                        <span className="stat-item">BPM: <strong>{fixedBpm}</strong></span>
                        <span className="stat-item">Tracks: <strong>{tracks.length}</strong></span>
                        <span className="stat-item">Duration: <strong>{getTotalDuration()}s</strong></span>
                    </div>
                </div>
                <div className="header-actions">
                    <button
                        className="toggle-library-btn"
                        onClick={() => setShowPresetLibrary(!showPresetLibrary)}
                    >
                        {showPresetLibrary ? 'Hide' : 'Show'} Presets
                    </button>
                    <button
                        className="play-arranger-btn"
                        onClick={() => currentlyPlaying ? null : onPlayTrack(getAllBlocks())}
                        disabled={getAllBlocks().length === 0}
                    >
                        {currentlyPlaying ? (
                            <>
                                <FaStop /> STOP
                            </>
                        ) : (
                            <>
                                <FaPlay /> PLAY
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="arranger-workspace">
                {showPresetLibrary && (
                    <div className="preset-library">
                        <h3>PRESET LIBRARY</h3>
                        <div className="preset-list">
                            {presetNames.map(name => {
                                const preset = allPresets[name];
                                const isPremium = preset?.premium;
                                return (
                                    <div
                                        key={name}
                                        className={`preset-item ${isPremium ? 'premium' : ''}`}
                                        draggable
                                        onDragStart={(e) => handlePresetDragStart(e, name)}
                                    >
                                        <span className="preset-name">{name}</span>
                                        {isPremium && <span className="premium-badge">★</span>}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                <div className="timeline-workspace">
                    <div className="timeline-controls">
                        <button className="add-track-btn" onClick={handleAddTrack}>
                            <FaPlus /> Add Track
                        </button>
                    </div>

                    <div className="timeline-container">
                        {/* Time Ruler */}
                        <div className="time-ruler">
                            <div className="ruler-labels" style={{ width: `${timelineWidth}px` }}>
                                {Array.from({ length: totalBars + 1 }, (_, i) => (
                                    <div key={i} className="ruler-mark" style={{ left: `${i * barWidth}px` }}>
                                        <span className="ruler-label">{i + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Tracks */}
                        <div className="tracks-container">
                            {tracks.map(track => (
                                <div key={track.id} className="timeline-track">
                                    <div className="track-header">
                                        <span className="track-name">{track.name}</span>
                                        <button
                                            className="remove-track-btn"
                                            onClick={() => handleRemoveTrack(track.id)}
                                            disabled={tracks.length === 1}
                                            title="Remove track"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                    <div
                                        className="track-lane"
                                        style={{ width: `${timelineWidth}px` }}
                                        onDragOver={handleTrackDragOver}
                                        onDrop={(e) => handleTrackDrop(e, track.id)}
                                    >
                                        {/* Grid lines */}
                                        {Array.from({ length: totalBars }, (_, i) => (
                                            <div
                                                key={i}
                                                className="grid-line"
                                                style={{ left: `${i * barWidth}px` }}
                                            />
                                        ))}

                                        {/* Blocks */}
                                        {track.blocks.map(block => {
                                            const preset = allPresets[block.presetName];
                                            const isPremium = preset?.premium;
                                            return (
                                                <div
                                                    key={block.id}
                                                    className={`timeline-block ${isPremium ? 'premium-block' : ''}`}
                                                    style={{
                                                        left: `${block.position * barWidth}px`,
                                                        width: `${block.duration * barWidth - 4}px`
                                                    }}
                                                    draggable
                                                    onDragStart={(e) => handleBlockDragStart(e, track.id, block.id)}
                                                >
                                                    <div className="block-content">
                                                        <span className="block-name">{block.presetName}</span>
                                                        <button
                                                            className="block-remove"
                                                            onClick={() => handleRemoveBlock(track.id, block.id)}
                                                        >
                                                            <FaTrash />
                                                        </button>
                                                    </div>
                                                    <div className="block-controls">
                                                        <input
                                                            type="number"
                                                            min="1"
                                                            max="16"
                                                            value={block.duration}
                                                            onChange={(e) => handleDurationChange(track.id, block.id, e.target.value)}
                                                            className="duration-input"
                                                            onClick={(e) => e.stopPropagation()}
                                                        />
                                                        <span className="duration-label">bars</span>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {getAllBlocks().length === 0 && (
                            <div className="empty-timeline">
                                <p>Drag presets from the library and drop them on the tracks</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .arranger-view {
                    padding: 20px;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }

                .arranger-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding-bottom: 15px;
                    border-bottom: 2px solid var(--accent-primary);
                }

                .header-info h2 {
                    margin: 0 0 8px 0;
                    color: var(--accent-primary);
                    font-size: 1.5rem;
                }

                .arranger-stats {
                    display: flex;
                    gap: 20px;
                }

                .stat-item {
                    color: var(--text-secondary);
                    font-size: 0.85rem;
                }

                .stat-item strong {
                    color: var(--text-primary);
                }

                .header-actions {
                    display: flex;
                    gap: 10px;
                }

                .toggle-library-btn {
                    padding: 10px 16px;
                    background: var(--surface-highlight);
                    color: var(--text-primary);
                    border: 1px solid var(--surface-border);
                    border-radius: 6px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: all 0.2s;
                }

                .toggle-library-btn:hover {
                    border-color: var(--accent-primary);
                    background: rgba(255, 107, 0, 0.1);
                }

                .play-arranger-btn {
                    padding: 10px 20px;
                    background: var(--accent-success);
                    color: var(--bg-primary);
                    border: none;
                    border-radius: 6px;
                    font-weight: bold;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    transition: all 0.2s;
                }

                .play-arranger-btn:hover:not(:disabled) {
                    background: #00ff88;
                    box-shadow: 0 0 15px var(--accent-success);
                }

                .play-arranger-btn:disabled {
                    opacity: 0.5;
                    cursor: not-allowed;
                }

                .arranger-workspace {
                    display: flex;
                    gap: 20px;
                    flex: 1;
                    overflow: hidden;
                }

                .preset-library {
                    width: 250px;
                    background: var(--surface-highlight);
                    border: 1px solid var(--surface-border);
                    border-radius: 8px;
                    padding: 15px;
                    overflow-y: auto;
                }

                .preset-library h3 {
                    margin: 0 0 15px 0;
                    font-size: 0.9rem;
                    color: var(--accent-primary);
                    letter-spacing: 0.5px;
                }

                .preset-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .preset-item {
                    padding: 10px;
                    background: var(--bg-primary);
                    border: 1px solid var(--surface-border);
                    border-radius: 6px;
                    cursor: grab;
                    transition: all 0.2s;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .preset-item:hover {
                    border-color: var(--accent-primary);
                    background: rgba(255, 107, 0, 0.1);
                    transform: translateX(4px);
                }

                .preset-item:active {
                    cursor: grabbing;
                }

                .preset-item.premium {
                    border-left: 3px solid #FFD700;
                }

                .preset-name {
                    font-size: 0.85rem;
                    font-weight: 500;
                    color: var(--text-primary);
                }

                .premium-badge {
                    color: #FFD700;
                    font-size: 0.9rem;
                }

                .timeline-workspace {
                    flex: 1;
                    display: flex;
                    flex-direction: column;
                    overflow: hidden;
                }

                .timeline-controls {
                    margin-bottom: 15px;
                }

                .add-track-btn {
                    padding: 8px 16px;
                    background: var(--accent-primary);
                    color: var(--bg-primary);
                    border: none;
                    border-radius: 6px;
                    font-weight: bold;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                    transition: all 0.2s;
                }

                .add-track-btn:hover {
                    background: #ff8040;
                    box-shadow: 0 0 10px var(--accent-primary);
                }

                .timeline-container {
                    flex: 1;
                    background: var(--bg-primary);
                    border: 2px solid var(--surface-border);
                    border-radius: 8px;
                    overflow: auto;
                    position: relative;
                }

                .time-ruler {
                    position: sticky;
                    top: 0;
                    background: var(--surface-highlight);
                    border-bottom: 2px solid var(--surface-border);
                    height: 40px;
                    z-index: 10;
                    overflow: hidden;
                }

                .ruler-labels {
                    position: relative;
                    height: 100%;
                }

                .ruler-mark {
                    position: absolute;
                    top: 0;
                    height: 100%;
                    border-left: 1px solid var(--surface-border);
                    display: flex;
                    align-items: center;
                    padding-left: 4px;
                }

                .ruler-label {
                    font-size: 0.75rem;
                    color: var(--text-secondary);
                    font-weight: bold;
                }

                .tracks-container {
                    padding: 10px 0;
                }

                .timeline-track {
                    display: flex;
                    margin-bottom: 10px;
                }

                .track-header {
                    width: 120px;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 0 10px;
                    background: var(--surface-highlight);
                    border-right: 2px solid var(--surface-border);
                }

                .track-name {
                    font-size: 0.85rem;
                    font-weight: bold;
                    color: var(--text-primary);
                }

                .remove-track-btn {
                    background: transparent;
                    border: none;
                    color: var(--text-secondary);
                    cursor: pointer;
                    padding: 4px;
                    transition: all 0.2s;
                }

                .remove-track-btn:hover:not(:disabled) {
                    color: #ff4444;
                }

                .remove-track-btn:disabled {
                    opacity: 0.3;
                    cursor: not-allowed;
                }

                .track-lane {
                    position: relative;
                    height: 80px;
                    background: repeating-linear-gradient(
                        90deg,
                        var(--bg-primary) 0px,
                        var(--bg-primary) 99px,
                        var(--surface-border) 99px,
                        var(--surface-border) 100px
                    );
                    border-bottom: 1px solid var(--surface-border);
                }

                .grid-line {
                    position: absolute;
                    top: 0;
                    width: 1px;
                    height: 100%;
                    background: var(--surface-border);
                    pointer-events: none;
                }

                .timeline-block {
                    position: absolute;
                    top: 4px;
                    height: 72px;
                    background: linear-gradient(135deg, var(--accent-primary), #ff8040);
                    border: 2px solid var(--accent-primary);
                    border-radius: 6px;
                    cursor: grab;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-between;
                    padding: 8px;
                    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
                    transition: all 0.2s;
                }

                .timeline-block:hover {
                    box-shadow: 0 4px 12px rgba(255, 107, 0, 0.5);
                    transform: translateY(-2px);
                }

                .timeline-block:active {
                    cursor: grabbing;
                }

                .timeline-block.premium-block {
                    background: linear-gradient(135deg, #FFD700, #ffed4e);
                    border-color: #FFD700;
                }

                .block-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                }

                .block-name {
                    font-size: 0.85rem;
                    font-weight: bold;
                    color: var(--bg-primary);
                    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    flex: 1;
                }

                .block-remove {
                    background: rgba(0, 0, 0, 0.3);
                    border: none;
                    color: white;
                    padding: 4px 6px;
                    border-radius: 4px;
                    cursor: pointer;
                    transition: all 0.2s;
                    display: flex;
                    align-items: center;
                    font-size: 0.75rem;
                }

                .block-remove:hover {
                    background: #ff4444;
                }

                .block-controls {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    margin-top: auto;
                }

                .duration-input {
                    width: 40px;
                    padding: 4px;
                    background: rgba(0, 0, 0, 0.3);
                    color: white;
                    border: 1px solid rgba(0, 0, 0, 0.3);
                    border-radius: 4px;
                    text-align: center;
                    font-weight: bold;
                    font-size: 0.85rem;
                }

                .duration-label {
                    font-size: 0.75rem;
                    color: rgba(0, 0, 0, 0.7);
                    font-weight: bold;
                }

                .empty-timeline {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    text-align: center;
                    color: var(--text-secondary);
                    pointer-events: none;
                }

                .empty-timeline p {
                    margin: 5px 0;
                    font-size: 0.9rem;
                }
            `}</style>
        </div>
    );
};

export default TrackArrangement;
