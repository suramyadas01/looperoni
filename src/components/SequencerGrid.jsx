import React, { useState, useRef } from 'react';
import { INSTRUMENT_NAMES } from '../constants';
import { FaMicrophone, FaTrash, FaPlus, FaCircle, FaCrown } from 'react-icons/fa';
import WaveformVisualizer from './WaveformVisualizer';
import { audio } from '../audio/AudioEngine';
import Knob from './Knob';

const SequencerGrid = ({
    pattern,
    currentStep,
    onToggleStep,
    onInstrumentClick,
    muteState,
    onToggleMute,
    audioTracks = [],
    onAddTrack,
    onArmTrack,
    onRemoveTrack,
    onToggleAudioMute,
    onTrackVolumeChange,
    instrumentVolumes = {},
    onInstrumentVolumeChange,
    bassChords = [],
    onBassChordChange,
    synthChords = [],
    onSynthChordChange,
    synthLengths = [],
    onSynthDrag,
    saxChords = [],
    onSaxChordChange,
    saxLengths = [],
    onSaxDrag,
    currentKey
}) => {
    const ROMAN_NUMERALS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii'];
    const MUSICAL_KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const DIATONIC_CHORDS = ['Maj', 'Min', 'Min', 'Maj', 'Maj', 'Min', 'Dim'];

    // Drag state for synth
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState(null);
    const [dragEnd, setDragEnd] = useState(null);
    const [dragChord, setDragChord] = useState('I');

    // Drag state for sax
    const [isSaxDragging, setIsSaxDragging] = useState(false);
    const [saxDragStart, setSaxDragStart] = useState(null);
    const [saxDragEnd, setSaxDragEnd] = useState(null);
    const [saxDragChord, setSaxDragChord] = useState('I');

    const getChordName = (roman) => {
        const romanToDegree = { 'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5, 'vii': 6 };
        const degree = romanToDegree[roman] !== undefined ? romanToDegree[roman] : 0;
        const scaleIntervals = [0, 2, 4, 5, 7, 9, 11];
        const rootIndex = MUSICAL_KEYS.indexOf(currentKey);
        const chordRootIndex = (rootIndex + scaleIntervals[degree]) % 12;
        return `${MUSICAL_KEYS[chordRootIndex]} ${DIATONIC_CHORDS[degree]}`;
    };

    const handleSynthMouseDown = (e, index, chord) => {
        // Don't start drag on select element
        if (e.target.tagName === 'SELECT') return;

        setIsDragging(true);
        setDragStart(index);
        setDragEnd(index);
        setDragChord(chord);
    };

    const handleSynthMouseEnter = (index) => {
        if (isDragging) {
            setDragEnd(index);
        }
    };

    const handleSynthMouseUp = () => {
        if (isDragging && dragStart !== null && dragEnd !== null) {
            // Only create extended note if dragged across multiple steps
            if (dragStart !== dragEnd && onSynthDrag) {
                onSynthDrag(dragStart, dragEnd, dragChord);
            }
        }
        setIsDragging(false);
        setDragStart(null);
        setDragEnd(null);
    };

    const handleSynthStepClick = (index) => {
        const length = synthLengths[index] || 0;
        const isActive = pattern.synth[index];

        // Check if this step is held (part of an extended note from earlier)
        const isHeld = !isActive && index > 0 && synthLengths.slice(0, index).some((len, i) => {
            return len > 0 && (i + len > index);
        });

        if (isHeld) {
            // Make it a standalone note with the current chord
            onSynthDrag(index, index, synthChords[index] || 'I');
        } else if (isActive) {
            // Turn it off
            onSynthChordChange(index, 'OFF');
        } else {
            // Turn it on as standalone
            onSynthDrag(index, index, synthChords[index] || 'I');
        }
    };

    const handleSaxMouseDown = (e, index, chord) => {
        // Don't start drag on select element
        if (e.target.tagName === 'SELECT') return;

        setIsSaxDragging(true);
        setSaxDragStart(index);
        setSaxDragEnd(index);
        setSaxDragChord(chord);
    };

    const handleSaxMouseEnter = (index) => {
        if (isSaxDragging) {
            setSaxDragEnd(index);
        }
    };

    const handleSaxMouseUp = () => {
        if (isSaxDragging && saxDragStart !== null && saxDragEnd !== null) {
            // Only create extended note if dragged across multiple steps
            if (saxDragStart !== saxDragEnd && onSaxDrag) {
                onSaxDrag(saxDragStart, saxDragEnd, saxDragChord);
            }
        }
        setIsSaxDragging(false);
        setSaxDragStart(null);
        setSaxDragEnd(null);
    };

    const handleSaxStepClick = (index) => {
        const length = saxLengths[index] || 0;
        const isActive = pattern.sax[index];

        // Check if this step is held (part of an extended note from earlier)
        const isHeld = !isActive && index > 0 && saxLengths.slice(0, index).some((len, i) => {
            return len > 0 && (i + len > index);
        });

        if (isHeld) {
            // Make it a standalone note with the current chord
            onSaxDrag(index, index, saxChords[index] || 'I');
        } else if (isActive) {
            // Turn it off
            onSaxChordChange(index, 'OFF');
        } else {
            // Turn it on as standalone
            onSaxDrag(index, index, saxChords[index] || 'I');
        }
    };

    return (
        <div className="sequencer-grid">
            {/* DRUM INSTRUMENT TRACKS */}
            {INSTRUMENT_NAMES.map((inst) => (
                <div className={`track ${(inst === 'bass' || inst === 'synth' || inst === 'sax') ? 'bass-track' : 'drum-track'} ${(inst === 'synth' || inst === 'sax') ? 'premium-track' : ''}`} key={inst}>
                    <div className="track-controls">
                        <input
                            type="checkbox"
                            checked={!muteState[inst]}
                            onChange={() => onToggleMute(inst)}
                            title="Toggle Track"
                            className="mute-checkbox"
                        />
                        <button
                            className={`track-label interactable ${muteState[inst] ? 'muted' : ''} ${(inst === 'synth' || inst === 'sax') ? 'premium-label' : ''}`}
                            onClick={() => onInstrumentClick(inst)}
                            title={(inst === 'synth' || inst === 'sax') ? 'Premium Feature - Click to tune' : 'Click to tune'}
                        >
                            {(inst === 'synth' || inst === 'sax') && (
                                <FaCrown style={{ color: '#FFD700', marginRight: '6px', fontSize: '0.85em' }} />
                            )}
                            {inst.toUpperCase()}
                        </button>
                    </div>

                    <div className="steps">
                        {pattern[inst].map((isActive, index) => {
                            if (inst === 'bass') {
                                return (
                                    <select
                                        key={index}
                                        className={`step bass-step ${isActive ? 'active' : ''} ${currentStep === index ? 'playing' : ''}`}
                                        value={isActive ? (bassChords[index] || 'I') : 'OFF'}
                                        onChange={(e) => onBassChordChange(index, e.target.value)}
                                    >
                                        <option value="OFF">OFF</option>
                                        {ROMAN_NUMERALS.map(rn => (
                                            <option key={rn} value={rn}>{getChordName(rn)}</option>
                                        ))}
                                    </select>
                                );
                            }

                            if (inst === 'synth') {
                                const length = synthLengths[index] || 0;
                                const isStart = isActive && length > 0;
                                const isHeld = !isStart && index > 0 && synthLengths.slice(0, index).some((len, i) => {
                                    return len > 0 && (i + len > index);
                                });
                                const isDragPreview = isDragging && index >= Math.min(dragStart, dragEnd) && index <= Math.max(dragStart, dragEnd);

                                return (
                                    <div
                                        key={index}
                                        className={`step synth-step-container ${isStart ? 'active' : ''} ${isHeld ? 'held' : ''} ${isDragPreview ? 'drag-preview' : ''} ${currentStep === index ? 'playing' : ''}`}
                                        onMouseDown={(e) => handleSynthMouseDown(e, index, synthChords[index] || 'I')}
                                        onMouseEnter={() => handleSynthMouseEnter(index)}
                                        onMouseUp={handleSynthMouseUp}
                                    >
                                        <div
                                            className="synth-step-area"
                                            onClick={() => handleSynthStepClick(index)}
                                            title={isStart ? `${getChordName(synthChords[index] || 'I')} (${length} steps)` : isHeld ? 'Click to make standalone' : 'Click or drag'}
                                        >
                                            {isStart && (
                                                <div className="synth-note-info">
                                                    <div className="synth-length">{length}</div>
                                                </div>
                                            )}
                                            <div className="step-led"></div>
                                        </div>
                                        {(isStart || isHeld) && (
                                            <select
                                                className="synth-chord-select"
                                                value={synthChords[index] || 'I'}
                                                onChange={(e) => {
                                                    const newChord = e.target.value;
                                                    const newChords = [...synthChords];
                                                    newChords[index] = newChord;
                                                    // Update chord without changing pattern
                                                    onSynthChordChange(index, newChord);
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {ROMAN_NUMERALS.map(rn => (
                                                    <option key={rn} value={rn}>{getChordName(rn)}</option>
                                                ))}
                                            </select>
                                        )}
                                    </div>
                                );
                            }

                            if (inst === 'sax') {
                                const length = saxLengths[index] || 0;
                                const isStart = isActive && length > 0;
                                const isHeld = !isStart && index > 0 && saxLengths.slice(0, index).some((len, i) => {
                                    return len > 0 && (i + len > index);
                                });
                                const isDragPreview = isSaxDragging && index >= Math.min(saxDragStart, saxDragEnd) && index <= Math.max(saxDragStart, saxDragEnd);

                                return (
                                    <div
                                        key={index}
                                        className={`step sax-step-container ${isStart ? 'active' : ''} ${isHeld ? 'held' : ''} ${isDragPreview ? 'drag-preview' : ''} ${currentStep === index ? 'playing' : ''}`}
                                        onMouseDown={(e) => handleSaxMouseDown(e, index, saxChords[index] || 'I')}
                                        onMouseEnter={() => handleSaxMouseEnter(index)}
                                        onMouseUp={handleSaxMouseUp}
                                    >
                                        <div
                                            className="sax-step-area"
                                            onClick={() => handleSaxStepClick(index)}
                                            title={isStart ? `${getChordName(saxChords[index] || 'I')} (${length} steps)` : isHeld ? 'Click to make standalone' : 'Click or drag'}
                                        >
                                            {isStart && (
                                                <div className="sax-note-info">
                                                    <div className="sax-length">{length}</div>
                                                </div>
                                            )}
                                            <div className="step-led"></div>
                                        </div>
                                        {(isStart || isHeld) && (
                                            <select
                                                className="sax-chord-select"
                                                value={saxChords[index] || 'I'}
                                                onChange={(e) => {
                                                    const newChord = e.target.value;
                                                    const newChords = [...saxChords];
                                                    newChords[index] = newChord;
                                                    // Update chord without changing pattern
                                                    onSaxChordChange(index, newChord);
                                                }}
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                {ROMAN_NUMERALS.map(rn => (
                                                    <option key={rn} value={rn}>{getChordName(rn)}</option>
                                                ))}
                                            </select>
                                        )}
                                    </div>
                                );
                            }

                            return (
                                <button
                                    key={index}
                                    className={`step ${isActive ? 'active' : ''} ${currentStep === index ? 'playing' : ''}`}
                                    onClick={() => onToggleStep(inst, index)}
                                >
                                    <div className="step-led"></div>
                                </button>
                            );
                        })}
                    </div>

                    <div className={`track-mixer ${(inst === 'synth' || inst === 'sax') ? 'premium-mixer' : ''}`}>
                        <Knob
                            min={-60}
                            max={6}
                            step={1}
                            value={instrumentVolumes[inst] || 0}
                            onChange={(val) => onInstrumentVolumeChange(inst, val)}
                            size={45}
                            label="VOL"
                            unit="dB"
                        />
                    </div>
                </div>
            ))}

            {/* CUSTOM AUDIO TRACKS */}
            {audioTracks.map((track) => (
                <div className="track audio-track" key={track.id}>
                    <div className="track-controls">
                        <input
                            type="checkbox"
                            checked={!muteState[track.id]}
                            onChange={() => onToggleAudioMute(track.id)}
                            className="mute-checkbox"
                        />
                        <span className="track-label audio-label">{track.name.toUpperCase()}</span>
                        <button
                            className="remove-track-btn"
                            onClick={() => onRemoveTrack(track.id)}
                            title="Remove Track"
                        >
                            <FaTrash />
                        </button>
                    </div>

                    <div className="audio-track-ui">
                        <div className="audio-visualizer-container">
                            <WaveformVisualizer
                                getData={() => audio.getWaveformData()}
                                isRecording={track.isRecording}
                                color="#ff4444"
                            />
                        </div>
                        <button
                            className={`record-btn ${track.isArmed ? 'armed' : ''} ${track.isRecording ? 'recording' : ''}`}
                            onClick={() => onArmTrack(track.id)}
                            disabled={track.isRecording}
                        >
                            <FaMicrophone />
                            <span>{track.isRecording ? 'REC...' : track.isArmed ? 'ARM' : 'LOOP'}</span>
                        </button>

                        {track.url && (
                            <div className="status-badge looping">
                                <FaCircle className="pulse" />
                            </div>
                        )}
                    </div>

                    <div className="track-mixer">
                        <Knob
                            min={-60}
                            max={6}
                            step={1}
                            value={track.volume}
                            onChange={(val) => onTrackVolumeChange(track.id, val)}
                            size={45}
                            label="VOL"
                            unit="dB"
                        />
                    </div>
                </div>
            ))}

            <button className="add-track-btn" onClick={onAddTrack}>
                <FaPlus />
                <span>ADD AUDIO TRACK</span>
            </button>

            <style>{`
                .synth-step-container {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    user-select: none;
                }

                .synth-step-area {
                    position: relative;
                    width: 100%;
                    height: 35px;
                    background: rgba(255, 215, 0, 0.05);
                    border: 1px solid rgba(255, 215, 0, 0.2);
                    cursor: crosshair;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .synth-step-container.held .synth-step-area {
                    background: linear-gradient(90deg, rgba(255, 215, 0, 0.4) 0%, rgba(255, 215, 0, 0.05) 100%);
                    opacity: 0.7;
                    cursor: pointer;
                }

                .synth-step-container.active .synth-step-area {
                    background: #FFD700;
                    box-shadow: 0 0 12px rgba(255, 215, 0, 0.6);
                    border-color: #FFD700;
                }

                .synth-step-container.drag-preview .synth-step-area {
                    background: rgba(255, 215, 0, 0.5);
                    opacity: 0.8;
                    border-color: #FFD700;
                }

                .synth-step-container.playing .synth-step-area {
                    border-color: var(--accent-success);
                    box-shadow: 0 0 15px var(--accent-success);
                }

                .synth-note-info {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2px;
                    z-index: 10;
                    pointer-events: none;
                }

                .synth-length {
                    font-size: 0.7rem;
                    font-weight: bold;
                    color: var(--bg-primary);
                }

                .synth-chord-select {
                    width: 100%;
                    height: 20px;
                    font-size: 0.65rem;
                    padding: 2px;
                    background: rgba(255, 215, 0, 0.1);
                    color: #FFD700;
                    border: 1px solid rgba(255, 215, 0, 0.4);
                    border-radius: 2px;
                    cursor: pointer;
                    text-align: center;
                    font-weight: bold;
                }

                .synth-chord-select:hover {
                    background: rgba(255, 215, 0, 0.2);
                    border-color: #FFD700;
                }

                .synth-chord-select:focus {
                    outline: none;
                    border-color: #FFD700;
                    box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
                }

                /* Sax step styles - similar to synth */
                .sax-step-container {
                    position: relative;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    user-select: none;
                }

                .sax-step-area {
                    position: relative;
                    width: 100%;
                    height: 35px;
                    background: rgba(255, 215, 0, 0.05);
                    border: 1px solid rgba(255, 215, 0, 0.2);
                    cursor: crosshair;
                    transition: all 0.2s ease;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }

                .sax-step-container.held .sax-step-area {
                    background: linear-gradient(90deg, rgba(255, 215, 0, 0.4) 0%, rgba(255, 215, 0, 0.05) 100%);
                    opacity: 0.7;
                    cursor: pointer;
                }

                .sax-step-container.active .sax-step-area {
                    background: #FFD700;
                    box-shadow: 0 0 12px rgba(255, 215, 0, 0.6);
                    border-color: #FFD700;
                }

                .sax-step-container.drag-preview .sax-step-area {
                    background: rgba(255, 215, 0, 0.5);
                    opacity: 0.8;
                    border-color: #FFD700;
                }

                .sax-step-container.playing .sax-step-area {
                    border-color: var(--accent-success);
                    box-shadow: 0 0 15px var(--accent-success);
                }

                .sax-note-info {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 2px;
                    z-index: 10;
                    pointer-events: none;
                }

                .sax-length {
                    font-size: 0.7rem;
                    font-weight: bold;
                    color: var(--bg-primary);
                }

                .sax-chord-select {
                    width: 100%;
                    height: 20px;
                    font-size: 0.65rem;
                    padding: 2px;
                    background: rgba(255, 215, 0, 0.1);
                    color: #FFD700;
                    border: 1px solid rgba(255, 215, 0, 0.4);
                    border-radius: 2px;
                    cursor: pointer;
                    text-align: center;
                    font-weight: bold;
                }

                .sax-chord-select:hover {
                    background: rgba(255, 215, 0, 0.2);
                    border-color: #FFD700;
                }

                .sax-chord-select:focus {
                    outline: none;
                    border-color: #FFD700;
                    box-shadow: 0 0 8px rgba(255, 215, 0, 0.5);
                }
            `}</style>
        </div>
    );
};

export default SequencerGrid;
