import { INSTRUMENT_NAMES } from '../constants';
import { FaMicrophone, FaTrash, FaPlus, FaCircle, FaCrown } from 'react-icons/fa';
import WaveformVisualizer from './WaveformVisualizer';
import { audio } from '../audio/AudioEngine';
import Knob from './Knob';
import NoteTrack from './NoteTrack';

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
    currentKey
}) => {
    const ROMAN_NUMERALS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii'];
    const MUSICAL_KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
    const DIATONIC_CHORDS = ['Maj', 'Min', 'Min', 'Maj', 'Maj', 'Min', 'Dim'];

    const getChordName = (roman) => {
        const romanToDegree = { 'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5, 'vii': 6 };
        const degree = romanToDegree[roman] !== undefined ? romanToDegree[roman] : 0;
        const scaleIntervals = [0, 2, 4, 5, 7, 9, 11];
        const rootIndex = MUSICAL_KEYS.indexOf(currentKey);
        const chordRootIndex = (rootIndex + scaleIntervals[degree]) % 12;
        return `${MUSICAL_KEYS[chordRootIndex]} ${DIATONIC_CHORDS[degree]}`;
    };

    const noteTracks = {
        synth: { lengths: synthLengths, chords: synthChords, onDraw: onSynthDrag, onChordChange: onSynthChordChange }
    };

    return (
        <div className="sequencer-grid">
            {/* DRUM INSTRUMENT TRACKS */}
            {INSTRUMENT_NAMES.map((inst) => (
                <div className={`track ${(inst === 'bass' || inst === 'synth') ? 'bass-track' : 'drum-track'} ${inst === 'synth' ? 'premium-track' : ''}`} key={inst}>
                    <div className="track-controls">
                        <input
                            type="checkbox"
                            checked={!muteState[inst]}
                            onChange={() => onToggleMute(inst)}
                            title="Toggle Track"
                            className="mute-checkbox"
                        />
                        <button
                            className={`track-label interactable ${muteState[inst] ? 'muted' : ''} ${inst === 'synth' ? 'premium-label' : ''}`}
                            onClick={() => onInstrumentClick(inst)}
                            title={inst === 'synth' ? 'Premium Feature - Click to tune' : 'Click to tune'}
                        >
                            {inst === 'synth' && (
                                <FaCrown style={{ color: '#FFD700', marginRight: '6px', fontSize: '0.85em' }} />
                            )}
                            {inst.toUpperCase()}
                        </button>
                    </div>

                    {noteTracks[inst] ? (
                        <NoteTrack
                            pattern={pattern[inst]}
                            currentStep={currentStep}
                            getChordName={getChordName}
                            {...noteTracks[inst]}
                        />
                    ) : (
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
                    )}

                    <div className={`track-mixer ${inst === 'synth' ? 'premium-mixer' : ''}`}>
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
        </div>
    );
};

export default SequencerGrid;
