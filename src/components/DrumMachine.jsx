import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../audio/AudioEngine';
import { INITIAL_PATTERN, PRESETS, INSTRUMENT_NAMES, INITIAL_MUTE_STATE } from '../constants';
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
  const [muteState, setMuteState] = useState(INITIAL_MUTE_STATE);
  const [customPresets, setCustomPresets] = useState({});

  // Ref to access current pattern inside the Tone.js loop callback without closure staleness
  const patternRef = useRef(pattern);
  useEffect(() => {
    patternRef.current = pattern;
  }, [pattern]);

  const loadPreset = (name, isCustom = false) => {
    const preset = isCustom ? customPresets[name] : PRESETS[name];
    if (preset) {
      setPattern(preset.pattern);
      setBpm(preset.bpm);
      audio.setBpm(preset.bpm);

      // Load instrument parameters if they exist
      if (preset.params) {
        Object.keys(preset.params).forEach(inst => {
          audio.updateInstrumentParams(inst, preset.params[inst]);
        });
      }


      // Load mute state if it exists
      if (preset.muteState) {
        setMuteState(preset.muteState);
        Object.keys(preset.muteState).forEach(inst => {
          audio.setMute(inst, preset.muteState[inst]);
        });
      } else {
        // Default to unmuted if not present in preset
        setMuteState(INITIAL_MUTE_STATE);
        Object.keys(INITIAL_MUTE_STATE).forEach(inst => {
          audio.setMute(inst, false);
        });
      }

      setSelectedPreset(name);
    }
  };

  const handleSavePreset = () => {
    const name = window.prompt("Enter a name for your preset:");
    if (!name) return;

    if (PRESETS[name] || customPresets[name]) {
      if (!window.confirm("A preset with this name already exists. Overwrite?")) return;
    }

    const newPreset = {
      bpm: bpm,
      pattern: JSON.parse(JSON.stringify(pattern)), // Deep copy
      params: audio.getAllInstrumentParams(),
      muteState: { ...muteState }
    };

    setCustomPresets(prev => ({
      ...prev,
      [name]: newPreset
    }));
    setSelectedPreset(name);
  };

  const handleDeletePreset = (name) => {
    if (!window.confirm(`Are you sure you want to delete the preset "${name}"?`)) return;

    setCustomPresets(prev => {
      const newPresets = { ...prev };
      delete newPresets[name];
      return newPresets;
    });

    if (selectedPreset === name) {
      setSelectedPreset(null);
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
        customPresets={customPresets}
        onSavePreset={handleSavePreset}
        onDeletePreset={handleDeletePreset}
      />

      <TuningModal
        instrument={tuningInstrument}
        onClose={() => setTuningInstrument(null)}
      />
    </div>
  );
};

export default DrumMachine;
