import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../audio/AudioEngine';
import { INITIAL_PATTERN, PRESETS, INSTRUMENT_NAMES, INITIAL_MUTE_STATE, INITIAL_BASS_CHORDS } from '../constants';
import { transposeChordProgression } from '../utils/chordTransposer';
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
  const [audioTracks, setAudioTracks] = useState([
    { id: 'track_init', name: 'Audio 1', isArmed: false, isRecording: false, url: null, volume: 0 }
  ]);
  const [instrumentVolumes, setInstrumentVolumes] = useState({
    kick: 0,
    snare: -3,
    hihat: -10,
    tom: -2,
    bass: -10
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentKey, setCurrentKey] = useState('C');
  const [bassChords, setBassChords] = useState(INITIAL_BASS_CHORDS);
  const containerRef = useRef(null);

  // Ref to access current values inside the Tone.js loop callback
  const patternRef = useRef(pattern);
  const audioTracksRef = useRef(audioTracks);
  const bassChordsRef = useRef(bassChords);

  useEffect(() => {
    patternRef.current = pattern;
  }, [pattern]);

  useEffect(() => {
    audioTracksRef.current = audioTracks;
  }, [audioTracks]);

  useEffect(() => {
    bassChordsRef.current = bassChords;
  }, [bassChords]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const loadPreset = (name, isCustom = false) => {
    const preset = isCustom ? customPresets[name] : PRESETS[name];
    if (preset) {
      setPattern(preset.pattern);
      setBpm(preset.bpm);
      audio.setBpm(preset.bpm);

      if (preset.params) {
        Object.keys(preset.params).forEach(inst => {
          audio.updateInstrumentParams(inst, preset.params[inst]);
        });
      }

      if (preset.bassChords) {
        setBassChords(preset.bassChords);
      } else {
        setBassChords(INITIAL_BASS_CHORDS);
      }

      if (preset.muteState) {
        setMuteState(preset.muteState);
        Object.keys(preset.muteState).forEach(inst => {
          audio.setMute(inst, preset.muteState[inst]);
        });
      } else {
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

    const newPreset = {
      bpm: bpm,
      pattern: JSON.parse(JSON.stringify(pattern)),
      params: audio.getAllInstrumentParams(),
      muteState: { ...muteState },
      bassChords: [...bassChords]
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
    if (selectedPreset === name) setSelectedPreset(null);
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
        setCurrentStep(step);
        const currentPattern = patternRef.current;
        const currentBassChords = bassChordsRef.current;

        INSTRUMENT_NAMES.forEach(inst => {
          if (currentPattern[inst][step]) {
            const extraData = inst === 'bass' ? { chord: currentBassChords[step] } : null;
            audio.playInstrument(inst, time, extraData);
          }
        });

        if (step === 0) {
          audioTracksRef.current.forEach(track => {
            if (track.url) audio.playCustomTrack(track.id, time);
          });
        }

        setAudioTracks(prev => prev.map(track => {
          if (track.isArmed && step === 0) {
            audio.startRecording();
            return { ...track, isArmed: false, isRecording: true };
          }
          if (track.isRecording && step === 15) {
            const finalize = async (id) => {
              const url = await audio.stopRecording(id);
              setAudioTracks(current => current.map(t =>
                t.id === id ? { ...t, isRecording: false, url } : t
              ));
            };
            finalize(track.id);
          }
          return track;
        }));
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
    setPattern({ ...pattern, [inst]: newRow });
  };

  const toggleMute = (id) => {
    const isMuted = !muteState[id];
    setMuteState(prev => ({ ...prev, [id]: isMuted }));
    if (INSTRUMENT_NAMES.includes(id)) audio.setMute(id, isMuted);
    else audio.setTrackMute(id, isMuted);
  };

  const handleAddAudioTrack = () => {
    const name = window.prompt("Enter track name:", `Track ${audioTracks.length + 1}`) || `Track ${audioTracks.length + 1}`;
    const id = `track_${Date.now()}`;
    setAudioTracks(prev => [...prev, { id, name, isArmed: false, isRecording: false, url: null, volume: 0 }]);
  };

  const handleArmTrack = (id) => {
    setAudioTracks(prev => prev.map(t => t.id === id ? { ...t, isArmed: !t.isArmed } : t));
  };

  const handleRemoveTrack = (id) => {
    audio.deleteCustomTrack(id);
    setAudioTracks(prev => prev.filter(t => t.id !== id));
  };

  const handleTrackVolumeChange = (id, volume) => {
    setAudioTracks(prev => prev.map(t => t.id === id ? { ...t, volume: parseFloat(volume) } : t));
    audio.setTrackVolume(id, volume);
  };

  const handleInstrumentVolumeChange = (inst, volume) => {
    setInstrumentVolumes(prev => ({ ...prev, [inst]: parseFloat(volume) }));
    audio.updateInstrumentParams(inst, { volume: parseFloat(volume) });
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) containerRef.current.requestFullscreen();
    else document.exitFullscreen();
  };

  const handleKeyChange = (e) => {
    const newKey = e.target.value;
    const oldKey = currentKey;

    // Intelligently transpose bass chords based on music theory
    const transposedChords = transposeChordProgression(bassChords, oldKey, newKey);
    setBassChords(transposedChords);

    setCurrentKey(newKey);
    audio.setKey(newKey);
  };

  const handleBassChordChange = (stepIndex, newChord) => {
    if (newChord === 'OFF') {
      setPattern(prev => ({
        ...prev,
        bass: prev.bass.map((s, i) => i === stepIndex ? 0 : s)
      }));
    } else {
      setPattern(prev => ({
        ...prev,
        bass: prev.bass.map((s, i) => i === stepIndex ? 1 : s)
      }));
      setBassChords(prev => {
        const next = [...prev];
        next[stepIndex] = newChord;
        return next;
      });
    }
  };

  return (
    <div className="app-layout">
      <div className="drum-machine-container" ref={containerRef}>
        <Header
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          bpm={bpm}
          onBpmChange={handleBpmChange}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
          currentKey={currentKey}
          onKeyChange={handleKeyChange}
        />
        <SequencerGrid
          pattern={pattern}
          currentStep={currentStep}
          onToggleStep={toggleStep}
          onInstrumentClick={(inst) => setTuningInstrument(inst)}
          muteState={muteState}
          onToggleMute={toggleMute}
          audioTracks={audioTracks}
          onAddTrack={handleAddAudioTrack}
          onArmTrack={handleArmTrack}
          onRemoveTrack={handleRemoveTrack}
          onToggleAudioMute={toggleMute}
          onTrackVolumeChange={handleTrackVolumeChange}
          instrumentVolumes={instrumentVolumes}
          onInstrumentVolumeChange={handleInstrumentVolumeChange}
          bassChords={bassChords}
          onBassChordChange={handleBassChordChange}
          currentKey={currentKey}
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
