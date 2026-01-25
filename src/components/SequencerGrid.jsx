import React from 'react';
import { INSTRUMENT_NAMES } from '../constants';

const SequencerGrid = ({ pattern, currentStep, onToggleStep, onInstrumentClick, muteState, onToggleMute }) => {
    return (
        <div className="sequencer-grid">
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
                </div>
            ))}
        </div>
    );
};

export default SequencerGrid;


