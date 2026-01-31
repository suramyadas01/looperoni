import React, { useState, useEffect } from 'react';
import { audio } from '../audio/AudioEngine';
import Knob from './Knob';
import { FaCrown } from 'react-icons/fa';

const TuningModal = ({ instrument, onClose }) => {
    const [params, setParams] = useState({});

    useEffect(() => {
        if (instrument) {
            setParams(audio.getInstrumentParams(instrument));
        }
    }, [instrument]);

    const updateParam = (key, value) => {
        const newParams = { ...params, [key]: parseFloat(value) };
        setParams(newParams);
        audio.updateInstrumentParams(instrument, newParams);
    };

    const handleTestSound = async () => {
        await audio.initialize();
        audio.playInstrument(instrument);
    };

    if (!instrument) return null;

    return (
        <div className="tuning-modal-overlay">
            <div className={`tuning-modal ${(instrument === 'synth' || instrument === 'sax') ? 'premium-modal' : ''}`}>
                <div className="modal-header">
                    <h3>
                        {(instrument === 'synth' || instrument === 'sax') && (
                            <FaCrown style={{ color: '#FFD700', marginRight: '8px', fontSize: '0.9em' }} />
                        )}
                        TUNE: {instrument.toUpperCase()}
                    </h3>
                    <div className="header-actions">
                        <button className="test-btn" onClick={handleTestSound}>
                            ▶ Test
                        </button>
                        <button className="close-btn" onClick={onClose}>×</button>
                    </div>
                </div>

                <div className="modal-content knobs-grid">
                    <Knob
                        label="Volume"
                        min={-60}
                        max={0}
                        value={params.volume || -10}
                        onChange={(v) => updateParam('volume', v)}
                        unit="dB"
                    />

                    {(instrument === 'kick' || instrument === 'tom') && (
                        <>
                            <Knob
                                label="Decay"
                                min={0.1}
                                max={2.0}
                                step={0.1}
                                value={params.decay || 0.4}
                                onChange={(v) => updateParam('decay', v)}
                                unit="s"
                            />
                            <Knob
                                label="Punch"
                                min={0}
                                max={0.5}
                                step={0.01}
                                value={params.pitchDecay || 0.05}
                                onChange={(v) => updateParam('pitchDecay', v)}
                            />
                            <Knob
                                label="Tone"
                                min={1}
                                max={20}
                                step={1}
                                value={params.octaves || 10}
                                onChange={(v) => updateParam('octaves', v)}
                            />
                        </>
                    )}

                    {instrument === 'snare' && (
                        <Knob
                            label="Snap"
                            min={0.1}
                            max={1.0}
                            step={0.05}
                            value={params.decay || 0.2}
                            onChange={(v) => updateParam('decay', v)}
                            unit="s"
                        />
                    )}

                    {instrument === 'hihat' && (
                        <>
                            <Knob
                                label="Length"
                                min={0.01}
                                max={0.5}
                                step={0.01}
                                value={params.decay || 0.1}
                                onChange={(v) => updateParam('decay', v)}
                                unit="s"
                            />
                            <Knob
                                label="Metal"
                                min={0.1}
                                max={10}
                                step={0.1}
                                value={params.harmonicity || 1}
                                onChange={(v) => updateParam('harmonicity', v)}
                            />
                        </>
                    )}

                    {instrument === 'bass' && (
                        <>
                            <Knob
                                label="Filter"
                                min={50}
                                max={1000}
                                step={10}
                                value={params.filterFreq || 200}
                                onChange={(v) => updateParam('filterFreq', v)}
                                unit="Hz"
                            />
                            <Knob
                                label="Attack"
                                min={0.001}
                                max={0.5}
                                step={0.01}
                                value={params.attack || 0.1}
                                onChange={(v) => updateParam('attack', v)}
                                unit="s"
                            />
                            <Knob
                                label="Decay"
                                min={0.1}
                                max={2.0}
                                step={0.1}
                                value={params.decay || 0.3}
                                onChange={(v) => updateParam('decay', v)}
                                unit="s"
                            />
                            <Knob
                                label="Sustain"
                                min={0}
                                max={1}
                                step={0.01}
                                value={params.sustain || 0.2}
                                onChange={(v) => updateParam('sustain', v)}
                            />
                        </>
                    )}

                    {instrument === 'synth' && (
                        <>
                            <Knob
                                label="Attack"
                                min={0.001}
                                max={0.5}
                                step={0.01}
                                value={params.attack || 0.02}
                                onChange={(v) => updateParam('attack', v)}
                                unit="s"
                            />
                            <Knob
                                label="Decay"
                                min={0.1}
                                max={2.0}
                                step={0.1}
                                value={params.decay || 0.3}
                                onChange={(v) => updateParam('decay', v)}
                                unit="s"
                            />
                            <Knob
                                label="Sustain"
                                min={0}
                                max={1}
                                step={0.01}
                                value={params.sustain || 0.5}
                                onChange={(v) => updateParam('sustain', v)}
                            />
                            <Knob
                                label="Release"
                                min={0.1}
                                max={3.0}
                                step={0.1}
                                value={params.release || 0.8}
                                onChange={(v) => updateParam('release', v)}
                                unit="s"
                            />
                        </>
                    )}

                    {instrument === 'sax' && (
                        <>
                            <Knob
                                label="ModIndex"
                                min={0}
                                max={20}
                                step={0.5}
                                value={params.modulationIndex || 10}
                                onChange={(v) => updateParam('modulationIndex', v)}
                            />
                            <Knob
                                label="Harmony"
                                min={0.5}
                                max={3.0}
                                step={0.1}
                                value={params.harmonicity || 1.5}
                                onChange={(v) => updateParam('harmonicity', v)}
                            />
                            <Knob
                                label="Attack"
                                min={0.001}
                                max={0.5}
                                step={0.01}
                                value={params.attack || 0.05}
                                onChange={(v) => updateParam('attack', v)}
                                unit="s"
                            />
                            <Knob
                                label="Decay"
                                min={0.1}
                                max={2.0}
                                step={0.1}
                                value={params.decay || 0.3}
                                onChange={(v) => updateParam('decay', v)}
                                unit="s"
                            />
                            <Knob
                                label="Sustain"
                                min={0}
                                max={1}
                                step={0.01}
                                value={params.sustain || 0.6}
                                onChange={(v) => updateParam('sustain', v)}
                            />
                            <Knob
                                label="Release"
                                min={0.1}
                                max={3.0}
                                step={0.1}
                                value={params.release || 1.0}
                                onChange={(v) => updateParam('release', v)}
                                unit="s"
                            />
                        </>
                    )}
                </div>
            </div>
            <style>{`
        .tuning-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(5px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
        }
        
        .tuning-modal {
          background: var(--surface-color);
          border: 1px solid var(--accent-primary);
          padding: 24px;
          border-radius: 12px;
          min-width: 300px; /* flexible width */
          max-width: 500px;
          box-shadow: 0 0 30px rgba(255, 107, 0, 0.3);
          animation: modalPop 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .tuning-modal.premium-modal {
          border-color: #FFD700;
          box-shadow: 0 0 30px rgba(255, 215, 0, 0.4);
          background: linear-gradient(135deg, var(--surface-color) 0%, rgba(255, 215, 0, 0.03) 100%);
        }

        .tuning-modal.premium-modal .modal-header h3 {
          color: #FFD700;
          display: flex;
          align-items: center;
        }
        
        .knobs-grid {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
        }

        @keyframes modalPop {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--surface-highlight);
          padding-bottom: 12px;
        }

        .modal-header h3 {
          margin: 0;
          font-size: 1.1rem;
          color: var(--accent-primary);
        }

        .header-actions {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .test-btn {
            background: var(--surface-highlight);
            color: var(--accent-success);
            border: 1px solid var(--accent-success);
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 0.8rem;
            transition: all 0.2s;
        }

        .test-btn:hover {
            background: var(--accent-success);
            color: black;
            box-shadow: 0 0 10px var(--accent-success);
        }

        .close-btn {
          font-size: 1.5rem;
          color: var(--text-secondary);
          line-height: 1;
        }
        
        .close-btn:hover {
          color: white;
        }

        .control-group {
          margin-bottom: 20px;
        }

        .control-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .control-group input[type="range"] {
          width: 100%;
          margin-bottom: 4px;
          accent-color: var(--accent-primary);
        }
        
        .control-group span {
           font-size: 0.8rem;
           font-family: monospace;
           color: var(--text-primary);
           float: right;
        }

      `}</style>
        </div>
    );
};

export default TuningModal;
