import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../audio/AudioEngine';
import { INITIAL_PATTERN, PRESETS, INSTRUMENT_NAMES, INITIAL_MUTE_STATE, INITIAL_BASS_CHORDS, INITIAL_SYNTH_LENGTHS, INITIAL_SAX_LENGTHS, USER_TIER_LIMITS } from '../constants';
import { transposeChordProgression } from '../utils/chordTransposer';
import { useAuth } from '../context/AuthContext';
import { presetService } from '../lib/presetService';
import Header from './Header';
import SequencerGrid from './SequencerGrid';
import PresetsPanel from './PresetsPanel';
import TuningModal from './TuningModal';
import SavePresetModal from './SavePresetModal';
import Modal from './Modal';
import TrackArrangement from './TrackArrangement';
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
  const [presetLimitInfo, setPresetLimitInfo] = useState({ count: 0, max: USER_TIER_LIMITS.FREE.MAX_PRESETS });
  const [audioTracks, setAudioTracks] = useState([
    { id: 'track_init', name: 'Audio 1', isArmed: false, isRecording: false, url: null, volume: 0 }
  ]);
  const [instrumentVolumes, setInstrumentVolumes] = useState({
    kick: 0,
    snare: -3,
    hihat: -10,
    tom: -2,
    bass: -10,
    synth: -12,
    sax: -8
  });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentKey, setCurrentKey] = useState('C');
  const [bassChords, setBassChords] = useState(INITIAL_BASS_CHORDS);
  const [synthChords, setSynthChords] = useState(INITIAL_BASS_CHORDS);
  const [synthLengths, setSynthLengths] = useState(INITIAL_SYNTH_LENGTHS);
  const [saxChords, setSaxChords] = useState(INITIAL_BASS_CHORDS);
  const [saxLengths, setSaxLengths] = useState(INITIAL_SAX_LENGTHS);
  const [metronomeEnabled, setMetronomeEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [modal, setModal] = useState({ isOpen: false, type: 'alert', title: '', message: '', onConfirm: null, danger: false });
  const [promptModal, setPromptModal] = useState({ isOpen: false, title: '', placeholder: '', value: '', onConfirm: null });
  const containerRef = useRef(null);
  const [activeTab, setActiveTab] = useState('pattern'); // 'pattern' or 'track'
  const [isPlayingTrack, setIsPlayingTrack] = useState(false);
  const trackPlaybackRef = useRef(null);

  // Ref to access current values inside the Tone.js loop callback
  const patternRef = useRef(pattern);
  const audioTracksRef = useRef(audioTracks);
  const bassChordsRef = useRef(bassChords);
  const synthChordsRef = useRef(synthChords);
  const synthLengthsRef = useRef(synthLengths);
  const saxChordsRef = useRef(saxChords);
  const saxLengthsRef = useRef(saxLengths);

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
    synthChordsRef.current = synthChords;
  }, [synthChords]);

  useEffect(() => {
    synthLengthsRef.current = synthLengths;
  }, [synthLengths]);

  useEffect(() => {
    saxChordsRef.current = saxChords;
  }, [saxChords]);

  useEffect(() => {
    saxLengthsRef.current = saxLengths;
  }, [saxLengths]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Keyboard shortcuts for toggling tracks (1-5)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ignore if user is typing in an input/textarea
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return;
      }

      // Map number keys 1-7 to instrument indices
      const keyToInstrument = {
        '1': 'kick',
        '2': 'snare',
        '3': 'hihat',
        '4': 'tom',
        '5': 'bass',
        '6': 'synth',
        '7': 'sax'
      };

      const instrument = keyToInstrument[e.key];
      if (instrument) {
        e.preventDefault(); // Prevent default browser behavior
        const isMuted = !muteState[instrument];
        setMuteState(prev => ({ ...prev, [instrument]: isMuted }));
        if (INSTRUMENT_NAMES.includes(instrument)) audio.setMute(instrument, isMuted);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [muteState]);

  // Cleanup: Stop audio when component unmounts (e.g., navigating away)
  useEffect(() => {
    return () => {
      audio.stop();
    };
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

        // Load preset count for limit display
        const count = await presetService.getPresetCount(user.id);
        setPresetLimitInfo({
          count: count,
          max: USER_TIER_LIMITS.FREE.MAX_PRESETS
        });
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

    // TODO: To restrict premium presets, uncomment this check:
    // if (preset && preset.premium && user?.tier !== 'PREMIUM') {
    //   setModal({
    //     isOpen: true,
    //     type: 'alert',
    //     title: 'Premium Feature',
    //     message: 'This preset requires a Premium subscription. Upgrade to unlock!',
    //     onConfirm: () => setModal({ ...modal, isOpen: false })
    //   });
    //   return;
    // }

    if (preset) {
      // Ensure pattern has all instruments (fill missing ones with empty arrays)
      const fullPattern = {
        ...INITIAL_PATTERN,
        ...preset.pattern
      };
      setPattern(fullPattern);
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

      if (preset.synthChords) {
        setSynthChords(preset.synthChords);
      } else {
        setSynthChords(INITIAL_BASS_CHORDS);
      }

      if (preset.synthLengths) {
        setSynthLengths(preset.synthLengths);
      } else {
        setSynthLengths(INITIAL_SYNTH_LENGTHS);
      }

      if (preset.saxChords) {
        setSaxChords(preset.saxChords);
      } else {
        setSaxChords(INITIAL_BASS_CHORDS);
      }

      if (preset.saxLengths) {
        setSaxLengths(preset.saxLengths);
      } else {
        setSaxLengths(INITIAL_SAX_LENGTHS);
      }

      if (preset.muteState) {
        // Merge preset mute state with initial state to ensure all instruments are present
        const fullMuteState = { ...INITIAL_MUTE_STATE, ...preset.muteState };
        setMuteState(fullMuteState);
        Object.keys(fullMuteState).forEach(inst => {
          audio.setMute(inst, fullMuteState[inst]);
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
    // Check if user is authenticated
    if (!user) {
      window.location.href = '/signup?action=save';
      return;
    }

    // Open the modal
    setSaveModalOpen(true);
  };

  const handleSavePresetConfirm = async (name) => {
    if (!name) return;

    const newPreset = {
      bpm: bpm,
      pattern: JSON.parse(JSON.stringify(pattern)),
      params: audio.getAllInstrumentParams(),
      muteState: { ...muteState },
      bassChords: [...bassChords],
      synthChords: [...synthChords],
      synthLengths: [...synthLengths],
      saxChords: [...saxChords],
      saxLengths: [...saxLengths]
    };

    // Update local state immediately for responsiveness
    const isOverwrite = !!customPresets[name];
    setCustomPresets(prev => ({
      ...prev,
      [name]: newPreset
    }));
    setSelectedPreset(name);

    // Update count if new preset
    if (!isOverwrite) {
      setPresetLimitInfo(prev => ({ ...prev, count: prev.count + 1 }));
    }

    // Close modal
    setSaveModalOpen(false);

    // Save to Supabase
    try {
      await presetService.savePreset(user.id, name, newPreset);
    } catch (error) {
      console.error('Failed to save preset to cloud:', error);

      // Revert optimistic update
      if (!isOverwrite) {
        setCustomPresets(prev => {
          const newPresets = { ...prev };
          delete newPresets[name];
          return newPresets;
        });
        setPresetLimitInfo(prev => ({ ...prev, count: prev.count - 1 }));
      }

      // Show user-friendly error
      if (error.code === 'limit_reached') {
        setModal({
          isOpen: true,
          type: 'alert',
          title: 'Preset Limit Reached',
          message: `You've reached the limit of ${error.metadata.maxAllowed} presets. Please delete an existing preset first.`,
          onConfirm: () => setModal({ ...modal, isOpen: false })
        });
      } else {
        setModal({
          isOpen: true,
          type: 'alert',
          title: 'Save Error',
          message: 'Failed to save preset. Please try again.',
          onConfirm: () => setModal({ ...modal, isOpen: false })
        });
      }
    }
  };

  const handleDeletePreset = (name) => {
    setModal({
      isOpen: true,
      type: 'confirm',
      title: 'Delete Preset',
      message: `Are you sure you want to delete the preset "${name}"?`,
      danger: true,
      onConfirm: async () => {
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
            // Decrement count after successful delete
            setPresetLimitInfo(prev => ({ ...prev, count: Math.max(0, prev.count - 1) }));
          } catch (error) {
            console.error('Failed to delete preset from cloud:', error);
          }
        }

        setModal({ ...modal, isOpen: false });
      }
    });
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
          setModal({
            isOpen: true,
            type: 'alert',
            title: 'Invalid Preset File',
            message: 'The selected file is not a valid preset file format.',
            onConfirm: () => setModal({ ...modal, isOpen: false })
          });
          return;
        }

        // Check preset limit before importing
        const currentCount = Object.keys(customPresets).length;
        const maxPresets = USER_TIER_LIMITS.FREE.MAX_PRESETS;
        const presetName = preset.name || file.name.replace('.rfpreset', '');
        const isOverwrite = !!customPresets[presetName];

        if (currentCount >= maxPresets && !isOverwrite) {
          setModal({
            isOpen: true,
            type: 'alert',
            title: 'Preset Limit Reached',
            message: `You've reached the limit of ${maxPresets} presets.\n\nDelete an existing preset first, or import with the name of a preset you want to overwrite.`,
            onConfirm: () => setModal({ ...modal, isOpen: false })
          });
          return;
        }

        // Add the preset to custom presets (loop library)
        const newPreset = {
          bpm: preset.bpm,
          pattern: preset.pattern,
          params: preset.params || {},
          muteState: preset.muteState || INITIAL_MUTE_STATE,
          bassChords: preset.bassChords || INITIAL_BASS_CHORDS,
          synthChords: preset.synthChords || INITIAL_BASS_CHORDS,
          synthLengths: preset.synthLengths || INITIAL_SYNTH_LENGTHS
        };

        setCustomPresets(prev => ({
          ...prev,
          [presetName]: newPreset
        }));

        // Update count if new preset
        if (!isOverwrite) {
          setPresetLimitInfo(prev => ({ ...prev, count: prev.count + 1 }));
        }

        // Save to Supabase
        try {
          await presetService.savePreset(user.id, presetName, newPreset);
        } catch (error) {
          console.error('Failed to sync imported preset to cloud:', error);

          // Revert optimistic update on error
          if (!isOverwrite) {
            setCustomPresets(prev => {
              const newPresets = { ...prev };
              delete newPresets[presetName];
              return newPresets;
            });
            setPresetLimitInfo(prev => ({ ...prev, count: prev.count - 1 }));
          }

          setModal({
            isOpen: true,
            type: 'alert',
            title: 'Import Error',
            message: 'Failed to save imported preset to cloud. Please try again.',
            onConfirm: () => setModal({ ...modal, isOpen: false })
          });
          return;
        }

        // Also load the preset immediately (ensure all instruments have patterns)
        const fullPattern = {
          ...INITIAL_PATTERN,
          ...preset.pattern
        };
        setPattern(fullPattern);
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

        if (preset.synthChords) {
          setSynthChords(preset.synthChords);
        } else {
          setSynthChords(INITIAL_BASS_CHORDS);
        }

        if (preset.synthLengths) {
          setSynthLengths(preset.synthLengths);
        } else {
          setSynthLengths(INITIAL_SYNTH_LENGTHS);
        }

        if (preset.saxChords) {
          setSaxChords(preset.saxChords);
        } else {
          setSaxChords(INITIAL_BASS_CHORDS);
        }

        if (preset.saxLengths) {
          setSaxLengths(preset.saxLengths);
        } else {
          setSaxLengths(INITIAL_SAX_LENGTHS);
        }

        if (preset.muteState) {
          const fullMuteState = { ...INITIAL_MUTE_STATE, ...preset.muteState };
          setMuteState(fullMuteState);
          Object.keys(fullMuteState).forEach(inst => {
            audio.setMute(inst, fullMuteState[inst]);
          });
        } else {
          setMuteState(INITIAL_MUTE_STATE);
          Object.keys(INITIAL_MUTE_STATE).forEach(inst => {
            audio.setMute(inst, false);
          });
        }

        setSelectedPreset(presetName);
        setModal({
          isOpen: true,
          type: 'alert',
          title: 'Import Successful',
          message: `Preset "${presetName}" imported and added to Loop Library!`,
          onConfirm: () => setModal({ ...modal, isOpen: false })
        });
      } catch (error) {
        setModal({
          isOpen: true,
          type: 'alert',
          title: 'Import Error',
          message: 'Error loading preset: ' + error.message,
          onConfirm: () => setModal({ ...modal, isOpen: false })
        });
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

    // Check if a preset is selected
    if (!selectedPreset) {
      setModal({
        isOpen: true,
        type: 'alert',
        title: 'No Preset Selected',
        message: 'Please select a preset from the Loop Library to export.',
        onConfirm: () => setModal({ ...modal, isOpen: false })
      });
      return;
    }

    setPromptModal({
      isOpen: true,
      title: 'Export Preset',
      placeholder: 'Enter a name for this preset...',
      value: selectedPreset, // Auto-populate with selected preset name
      onConfirm: (name) => {
        if (!name) return;

        const preset = {
          version: "1.0",
          name: name,
          bpm: bpm,
          pattern: JSON.parse(JSON.stringify(pattern)),
          params: audio.getAllInstrumentParams(),
          bassChords: [...bassChords],
          synthChords: [...synthChords],
          synthLengths: [...synthLengths],
          saxChords: [...saxChords],
          saxLengths: [...saxLengths],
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

        setPromptModal({ ...promptModal, isOpen: false });
      }
    });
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
        const currentSynthChords = synthChordsRef.current;
        const currentSynthLengths = synthLengthsRef.current;
        const currentSaxChords = saxChordsRef.current;
        const currentSaxLengths = saxLengthsRef.current;

        // Play metronome click
        audio.playMetronome(step, time);

        INSTRUMENT_NAMES.forEach(inst => {
          if (currentPattern[inst][step]) {
            let extraData = null;
            if (inst === 'bass') {
              extraData = { chord: currentBassChords[step] };
            } else if (inst === 'synth') {
              const noteLength = currentSynthLengths[step] || 1;
              extraData = { chord: currentSynthChords[step], length: noteLength };
            } else if (inst === 'sax') {
              const noteLength = currentSaxLengths[step] || 1;
              extraData = { chord: currentSaxChords[step], length: noteLength };
            }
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
    setPromptModal({
      isOpen: true,
      title: 'Add Audio Track',
      placeholder: 'Enter track name...',
      value: `Track ${audioTracks.length + 1}`,
      onConfirm: (name) => {
        const trackName = name || `Track ${audioTracks.length + 1}`;
        const id = `track_${Date.now()}`;
        setAudioTracks(prev => [...prev, { id, name: trackName, isArmed: false, isRecording: false, url: null, volume: 0 }]);
        setPromptModal({ ...promptModal, isOpen: false });
      }
    });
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

    // Intelligently transpose bass, synth, and sax chords based on music theory
    const transposedBassChords = transposeChordProgression(bassChords, oldKey, newKey);
    setBassChords(transposedBassChords);

    const transposedSynthChords = transposeChordProgression(synthChords, oldKey, newKey);
    setSynthChords(transposedSynthChords);

    const transposedSaxChords = transposeChordProgression(saxChords, oldKey, newKey);
    setSaxChords(transposedSaxChords);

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

  const handleSynthChordChange = (stepIndex, newChord) => {
    if (newChord === 'OFF') {
      // Turn off the note and clear its length
      setPattern(prev => ({
        ...prev,
        synth: prev.synth.map((s, i) => i === stepIndex ? 0 : s)
      }));
      setSynthLengths(prev => {
        const next = [...prev];
        next[stepIndex] = 0;
        return next;
      });
    } else {
      // Just update the chord, don't change pattern or length
      setSynthChords(prev => {
        const next = [...prev];
        next[stepIndex] = newChord;
        return next;
      });
    }
  };

  const handleSynthDrag = (startIndex, endIndex, chord) => {
    const start = Math.min(startIndex, endIndex);
    const end = Math.max(startIndex, endIndex);
    const length = end - start + 1;

    // Update pattern - activate start step, deactivate others in range
    setPattern(prev => ({
      ...prev,
      synth: prev.synth.map((s, i) => {
        if (i === start) return 1;
        if (i > start && i <= end) return 0;
        return s;
      })
    }));

    // Update chord for the start step
    setSynthChords(prev => {
      const next = [...prev];
      next[start] = chord;
      return next;
    });

    // Update lengths - set length for start step, clear others in range
    setSynthLengths(prev => {
      const next = [...prev];
      next[start] = length;
      for (let i = start + 1; i <= end; i++) {
        next[i] = 0;
      }
      return next;
    });
  };

  const handleSaxChordChange = (stepIndex, newChord) => {
    if (newChord === 'OFF') {
      // Turn off the note and clear its length
      setPattern(prev => ({
        ...prev,
        sax: prev.sax.map((s, i) => i === stepIndex ? 0 : s)
      }));
      setSaxLengths(prev => {
        const next = [...prev];
        next[stepIndex] = 0;
        return next;
      });
    } else {
      // Just update the chord, don't change pattern or length
      setSaxChords(prev => {
        const next = [...prev];
        next[stepIndex] = newChord;
        return next;
      });
    }
  };

  const handleSaxDrag = (startIndex, endIndex, chord) => {
    const start = Math.min(startIndex, endIndex);
    const end = Math.max(startIndex, endIndex);
    const length = end - start + 1;

    // Update pattern - activate start step, deactivate others in range
    setPattern(prev => ({
      ...prev,
      sax: prev.sax.map((s, i) => {
        if (i === start) return 1;
        if (i > start && i <= end) return 0;
        return s;
      })
    }));

    // Update chord for the start step
    setSaxChords(prev => {
      const next = [...prev];
      next[start] = chord;
      return next;
    });

    // Update lengths - set length for start step, clear others in range
    setSaxLengths(prev => {
      const next = [...prev];
      next[start] = length;
      for (let i = start + 1; i <= end; i++) {
        next[i] = 0;
      }
      return next;
    });
  };

  const handleClearSequence = () => {
    setPattern(INITIAL_PATTERN);
    setBassChords(INITIAL_BASS_CHORDS);
    setSynthChords(INITIAL_BASS_CHORDS);
    setSynthLengths(INITIAL_SYNTH_LENGTHS);
    setSaxChords(INITIAL_BASS_CHORDS);
    setSaxLengths(INITIAL_SAX_LENGTHS);
  };

  const toggleMetronome = () => {
    const newState = !metronomeEnabled;
    setMetronomeEnabled(newState);
    audio.setMetronome(newState);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(prev => !prev);
  };

  const handlePlayTrack = async (arrangerBlocks) => {
    if (arrangerBlocks.length === 0 || isPlayingTrack) return;

    await audio.initialize();
    setIsPlayingTrack(true);

    // Sort blocks by position
    const sortedBlocks = [...arrangerBlocks].sort((a, b) => a.position - b.position);

    let currentBlockIndex = 0;
    let currentBar = 0;

    const playNextBlock = () => {
      if (currentBlockIndex >= sortedBlocks.length) {
        // Arrangement finished
        audio.stop();
        setIsPlayingTrack(false);
        setIsPlaying(false);
        return;
      }

      const block = sortedBlocks[currentBlockIndex];
      const presetName = block.presetName;
      const preset = { ...PRESETS, ...customPresets }[presetName];

      if (!preset) {
        currentBlockIndex++;
        playNextBlock();
        return;
      }

      // Load the preset but keep the current BPM
      const currentBpm = bpm;
      loadPreset(presetName, !!customPresets[presetName]);
      // Restore the BPM to keep it fixed
      setBpm(currentBpm);
      audio.setBpm(currentBpm);

      // Start playing if not already
      if (!isPlaying) {
        togglePlay();
      }

      // Duration of one bar (16 steps) in ms
      const barDuration = (60 / bpm) * 4 * 1000;

      // Play for the duration of the block
      trackPlaybackRef.current = setTimeout(() => {
        currentBar += block.duration;
        currentBlockIndex++;
        playNextBlock();
      }, barDuration * block.duration);
    };

    playNextBlock();
  };

  // Cleanup track playback on unmount
  useEffect(() => {
    return () => {
      if (trackPlaybackRef.current) {
        clearTimeout(trackPlaybackRef.current);
      }
    };
  }, []);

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

        <div className="tab-bar">
          <button
            className={`tab-button ${activeTab === 'pattern' ? 'active' : ''}`}
            onClick={() => setActiveTab('pattern')}
          >
            PATTERN
          </button>
          <button
            className={`tab-button ${activeTab === 'arranger' ? 'active' : ''}`}
            onClick={() => setActiveTab('arranger')}
          >
            ARRANGER
          </button>
        </div>

        {activeTab === 'pattern' ? (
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
          synthChords={synthChords}
          onSynthChordChange={handleSynthChordChange}
          synthLengths={synthLengths}
          onSynthDrag={handleSynthDrag}
          saxChords={saxChords}
          onSaxChordChange={handleSaxChordChange}
          saxLengths={saxLengths}
          onSaxDrag={handleSaxDrag}
          currentKey={currentKey}
        />
        ) : (
          <TrackArrangement
            customPresets={customPresets}
            onPlayTrack={handlePlayTrack}
            currentlyPlaying={isPlayingTrack}
            fixedBpm={bpm}
          />
        )}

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
          presetLimitInfo={presetLimitInfo}
          user={user}
        />
      </div>
      <SavePresetModal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        onSave={handleSavePresetConfirm}
        existingPresets={Object.keys(customPresets)}
        isAtLimit={presetLimitInfo.count >= presetLimitInfo.max}
        currentCount={presetLimitInfo.count}
        maxPresets={presetLimitInfo.max}
      />
      <Modal
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        onConfirm={modal.onConfirm || (() => setModal({ ...modal, isOpen: false }))}
        title={modal.title}
        type={modal.type}
        danger={modal.danger}
      >
        <p>{modal.message}</p>
      </Modal>
      <Modal
        isOpen={promptModal.isOpen}
        onClose={() => setPromptModal({ ...promptModal, isOpen: false })}
        onConfirm={promptModal.onConfirm}
        title={promptModal.title}
        type="prompt"
        showInput={true}
        inputPlaceholder={promptModal.placeholder}
        inputValue={promptModal.value}
      />
    </div>
  );
};

export default DrumMachine;
