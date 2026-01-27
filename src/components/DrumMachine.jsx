import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../audio/AudioEngine';
import { INITIAL_PATTERN, PRESETS, INSTRUMENT_NAMES, INITIAL_MUTE_STATE, INITIAL_BASS_CHORDS } from '../constants';
import { transposeChordProgression } from '../utils/chordTransposer';
import { useAuth } from '../context/AuthContext';
import { presetService } from '../lib/presetService';
import Header from './Header';
import SequencerGrid from './SequencerGrid';
import PresetsPanel from './PresetsPanel';
import TuningModal from './TuningModal';
import '../styles/DrumMachine.css';

const DrumMachine = () => {
  const { user } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(120);
  const [currentStep, setCurrentStep] = useState(0);
  const [pattern, setPattern] = useState(INITIAL_PATTERN);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [tuningInstrument, setTuningInstrument] = useState(null);
  const [muteState, setMuteState] = useState(INITIAL_MUTE_STATE);
  const [customPresets, setCustomPresets] = useState({});
  const [presetsLoading, setPresetsLoading] = useState(true);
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
  const [metronomeEnabled, setMetronomeEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  // Load user presets from Supabase
  useEffect(() => {
    const loadUserPresets = async () => {
      if (!user) {
        setPresetsLoading(false);
        return;
      }

      try {
        const presets = await presetService.fetchUserPresets(user.id);
        setCustomPresets(presets);
      } catch (error) {
        console.error('Failed to load presets:', error);
      } finally {
        setPresetsLoading(false);
      }
    };

    loadUserPresets();
  }, [user]);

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

  const handleSavePreset = async () => {
    // Check if user is authenticated
    if (!user) {
      window.location.href = '/signup?action=save';
      return;
    }

    const name = window.prompt("Enter a name for your preset:");
    if (!name) return;

    const newPreset = {
      bpm: bpm,
      pattern: JSON.parse(JSON.stringify(pattern)),
      params: audio.getAllInstrumentParams(),
      muteState: { ...muteState },
      bassChords: [...bassChords]
    };

    // Update local state immediately for responsiveness
    setCustomPresets(prev => ({
      ...prev,
      [name]: newPreset
    }));
    setSelectedPreset(name);

    // Save to Supabase
    try {
      await presetService.savePreset(user.id, name, newPreset);
    } catch (error) {
      console.error('Failed to save preset to cloud:', error);
      alert('Failed to save preset. Please try again.');
    }
  };

  const handleDeletePreset = async (name) => {
    if (!window.confirm(`Are you sure you want to delete the preset "${name}"?`)) return;

    const presetToDelete = customPresets[name];

    // Update local state immediately
    setCustomPresets(prev => {
      const newPresets = { ...prev };
      delete newPresets[name];
      return newPresets;
    });
    if (selectedPreset === name) setSelectedPreset(null);

    // Delete from Supabase
    if (user && presetToDelete?._id) {
      try {
        await presetService.deletePreset(presetToDelete._id);
      } catch (error) {
        console.error('Failed to delete preset from cloud:', error);
      }
    }
  };

  const handleImportPreset = () => {
    // Check if user is authenticated
    if (!user) {
      window.location.href = '/signup?action=import';
      return;
    }

    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.rfpreset';

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      try {
        const text = await file.text();
        const preset = JSON.parse(text);

        // Validate preset structure
        if (!preset.version || !preset.pattern) {
          alert('Invalid preset file format');
          return;
        }

        // Add the preset to custom presets (loop library)
        const presetName = preset.name || file.name.replace('.rfpreset', '');
        const newPreset = {
          bpm: preset.bpm,
          pattern: preset.pattern,
          params: preset.params || {},
          muteState: preset.muteState || INITIAL_MUTE_STATE,
          bassChords: preset.bassChords || INITIAL_BASS_CHORDS
        };

        setCustomPresets(prev => ({
          ...prev,
          [presetName]: newPreset
        }));

        // Save to Supabase
        try {
          await presetService.savePreset(user.id, presetName, newPreset);
        } catch (error) {
          console.error('Failed to sync imported preset to cloud:', error);
          alert('Failed to save imported preset to cloud. Please try again.');
        }

        // Also load the preset immediately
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
        }

        if (preset.muteState) {
          setMuteState(preset.muteState);
          Object.keys(preset.muteState).forEach(inst => {
            audio.setMute(inst, preset.muteState[inst]);
          });
        }

        setSelectedPreset(presetName);
        alert(`Preset "${presetName}" imported and added to Loop Library!`);
      } catch (error) {
        alert('Error loading preset: ' + error.message);
      }
    };

    input.click();
  };

  const handleExportPreset = () => {
    // Check if user is authenticated
    if (!user) {
      window.location.href = '/signup?action=export';
      return;
    }

    const name = window.prompt("Enter a name for this preset:", "My Preset");
    if (!name) return;

    const preset = {
      version: "1.0",
      name: name,
      bpm: bpm,
      pattern: JSON.parse(JSON.stringify(pattern)),
      params: audio.getAllInstrumentParams(),
      bassChords: [...bassChords],
      muteState: { ...muteState }
    };

    // Create blob and download
    const blob = new Blob([JSON.stringify(preset, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.rfpreset`;
    a.click();
    URL.revokeObjectURL(url);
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

        // Play metronome click
        audio.playMetronome(step, time);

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

  const handleClearSequence = () => {
    setPattern(INITIAL_PATTERN);
    setBassChords(INITIAL_BASS_CHORDS);
  };

  const toggleMetronome = () => {
    const newState = !metronomeEnabled;
    setMetronomeEnabled(newState);
    audio.setMetronome(newState);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  return (
    <div className={`app-layout ${mobileMenuOpen ? 'mobile-menu-open' : ''}`}>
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
          onClearSequence={handleClearSequence}
          metronomeEnabled={metronomeEnabled}
          onToggleMetronome={toggleMetronome}
          mobileMenuOpen={mobileMenuOpen}
          onToggleMobileMenu={toggleMobileMenu}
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
        <TuningModal
          instrument={tuningInstrument}
          onClose={() => setTuningInstrument(null)}
        />
      </div>
      <div className={`presets-panel-wrapper ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-overlay" onClick={toggleMobileMenu}></div>
        <PresetsPanel
          selectedPreset={selectedPreset}
          onLoadPreset={loadPreset}
          customPresets={customPresets}
          onSavePreset={handleSavePreset}
          onDeletePreset={handleDeletePreset}
          onImportPreset={handleImportPreset}
          onExportPreset={handleExportPreset}
          onClose={toggleMobileMenu}
        />
      </div>
    </div>
  );
};

export default DrumMachine;
