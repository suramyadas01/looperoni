import { INSTRUMENT_NAMES } from '../constants';
import { FaMicrophone, FaTrash, FaPlus, FaCircle } from 'react-icons/fa';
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
    onInstrumentVolumeChange
}) => {
    return (
        <div className="sequencer-grid">
            {/* DRUM INSTRUMENT TRACKS */}
            {INSTRUMENT_NAMES.map((inst) => (
                <div className="track" key={inst}>
                    <div className="track-controls">
                        <input
                            type="checkbox"
                            checked={!muteState[inst]}
                            onChange={() => onToggleMute(inst)}
                            title="Toggle Track"
                            className="mute-checkbox"
                        />
                        <button
                            className={`track-label interactable ${muteState[inst] ? 'muted' : ''}`}
                            onClick={() => onInstrumentClick(inst)}
                            title="Click to tune"
                        >
                            {inst.toUpperCase()}
                        </button>
                    </div>

                    <div className="steps">
                        {pattern[inst].map((isActive, index) => (
                            <button
                                key={index}
                                className={`step ${isActive ? 'active' : ''} ${currentStep === index ? 'playing' : ''}`}
                                onClick={() => onToggleStep(inst, index)}
                            >
                                <div className="step-led"></div>
                            </button>
                        ))}
                    </div>

                    <div className="track-mixer">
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


