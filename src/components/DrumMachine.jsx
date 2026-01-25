import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../audio/AudioEngine';
import { INITIAL_PATTERN, PRESETS, INSTRUMENT_NAMES } from '../constants';
import Header from './Header';
import SequencerGrid from './SequencerGrid';
import PresetsPanel from './PresetsPanel';
import TuningModal from './TuningModal';
import '../styles/DrumMachine.css';

const DrumMachine = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);
  const [currentStep, setCurrentStep] = useState(0);
  const [pattern, setPattern] = useState(INITIAL_PATTERN);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [tuningInstrument, setTuningInstrument] = useState(null);
  const [muteState, setMuteState] = useState({
    kick: false,
    snare: false,
    hihat: false,
    tom: false,
    bass: false
  });

  // Ref to access current pattern inside the Tone.js loop callback without closure staleness
  const patternRef = useRef(pattern);
  useEffect(() => {
    patternRef.current = pattern;
  }, [pattern]);

  const loadPreset = (name) => {
    const preset = PRESETS[name];
    if (preset) {
      setPattern(preset.pattern);
      setBpm(preset.bpm);
      audio.setBpm(preset.bpm);
      setSelectedPreset(name);
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      audio.stop();
      setIsPlaying(false);
      setCurrentStep(0);
    } else {
      await audio.initialize();
      audio.setBpm(bpm);
      audio.start((step, time) => {
        // Update UI step
        setCurrentStep(step);

        /* triggers */
        const currentPattern = patternRef.current;
        INSTRUMENT_NAMES.forEach(inst => {
          if (currentPattern[inst][step]) {
            audio.playInstrument(inst, time);
          }
        });
      });
      setIsPlaying(true);
    }
  };

  const handleBpmChange = (e) => {
    const newBpm = parseInt(e.target.value);
    setBpm(newBpm);
    audio.setBpm(newBpm);
  };

  const toggleStep = (inst, stepIndex) => {
    const newRow = [...pattern[inst]];
    newRow[stepIndex] = newRow[stepIndex] ? 0 : 1;
    setPattern({
      ...pattern,
      [inst]: newRow
    });
  };

  const toggleMute = (inst) => {
    const isMuted = !muteState[inst];
    setMuteState(prev => ({ ...prev, [inst]: isMuted }));
    audio.setMute(inst, isMuted);
  };

  return (
    <div className="app-layout">
      <div className="drum-machine-container">
        <Header
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          bpm={bpm}
          onBpmChange={handleBpmChange}
        />

        <SequencerGrid
          pattern={pattern}
          currentStep={currentStep}
          onToggleStep={toggleStep}
          onInstrumentClick={(inst) => setTuningInstrument(inst)}
          muteState={muteState}
          onToggleMute={toggleMute}
        />
      </div>

      <PresetsPanel
        selectedPreset={selectedPreset}
        onLoadPreset={loadPreset}
      />

      <TuningModal
        instrument={tuningInstrument}
        onClose={() => setTuningInstrument(null)}
      />
    </div>
  );
};

export default DrumMachine;
