import * as Tone from 'tone';
import { INITIAL_MUTE_STATE, MUSICAL_KEYS, DIATONIC_CHORDS, CHORD_STRUCTURES } from '../constants';

class AudioEngine {
    constructor() {
        this.instruments = {
            kick: new Tone.MembraneSynth({
                pitchDecay: 0.05,
                octaves: 10,
                oscillator: { type: "sine" },
                envelope: {
                    attack: 0.001,
                    decay: 0.4,
                    sustain: 0.01,
                    release: 1.4,
                    attackCurve: "exponential"
                }
            }).toDestination(),

            snare: new Tone.NoiseSynth({
                noise: { type: "white" },
                envelope: {
                    attack: 0.005,
                    decay: 0.2,
                    sustain: 0,
                }
            }).toDestination(),

            hihat: new Tone.MetalSynth({
                frequency: 200,
                envelope: {
                    attack: 0.001,
                    decay: 0.1,
                    release: 0.01
                },
                harmonicity: 5.1,
                modulationIndex: 32,
                resonance: 4000,
                octaves: 1.5
            }).toDestination(),

            tom: new Tone.MembraneSynth({
                pitchDecay: 0.05,
                octaves: 4,
                oscillator: { type: "sine" }
            }).toDestination(),

            bass: new Tone.PolySynth(Tone.MonoSynth, {
                oscillator: { type: "sawtooth" },
                envelope: {
                    attack: 0.005,
                    decay: 0.2,
                    sustain: 0.4,
                    release: 0.8,
                },
                filterEnvelope: {
                    attack: 0.005,
                    decay: 0.2,
                    sustain: 0.2,
                    baseFrequency: 150,
                    octaves: 3
                }
            }).toDestination(),

            synth: new Tone.PolySynth(Tone.Synth, {
                oscillator: { type: "triangle" },
                envelope: {
                    attack: 0.02,
                    decay: 0.3,
                    sustain: 0.5,
                    release: 0.8,
                }
            }).toDestination(),

            sax: new Tone.PolySynth(Tone.FMSynth, {
                harmonicity: 1.5,
                modulationIndex: 10,
                oscillator: { type: "sine" },
                envelope: {
                    attack: 0.05,
                    decay: 0.3,
                    sustain: 0.6,
                    release: 1.0,
                },
                modulation: { type: "sine" },
                modulationEnvelope: {
                    attack: 0.01,
                    decay: 0.2,
                    sustain: 0.3,
                    release: 0.5
                }
            }).toDestination()
        };

        // Add some volume controls
        this.instruments.kick.volume.value = 0;
        this.instruments.snare.volume.value = -3;
        this.instruments.hihat.volume.value = -10;
        this.instruments.tom.volume.value = -2;
        this.instruments.bass.volume.value = -10;
        this.instruments.synth.volume.value = -12;
        this.instruments.sax.volume.value = -8;

        this.isPlaying = false;
        this.currentStep = 0;
        this.loop = null;
        this.muted = {
            kick: false,
            snare: false,
            hihat: false,
            tom: false,
            bass: false,
            synth: false,
            sax: false
        };
        this.currentKey = "C";

        // Live Looping setup
        this.mic = new Tone.UserMedia();
        this.recorder = new Tone.Recorder();
        this.waveform = new Tone.Waveform(1024);
        this.customTracks = {}; // { trackId: { player, recordedBpm } }

        // Connect mic THROUGH recorder and waveform for analysis
        this.mic.connect(this.recorder);
        this.mic.connect(this.waveform);

        // Metronome setup
        this.metronome = new Tone.MembraneSynth({
            pitchDecay: 0.008,
            octaves: 10,
            envelope: {
                attack: 0.001,
                decay: 0.3,
                sustain: 0
            }
        }).toDestination();
        this.metronome.volume.value = -18;
        this.metronomeEnabled = false;
    }

    async initialize() {
        await Tone.start();
        try {
            await this.mic.open();
            console.log("Audio Engine & Mic Initialized");
        } catch (e) {
            console.warn("Mic access denied or not available:", e);
        }
    }

    setBpm(bpm) {
        Tone.Transport.bpm.value = bpm;
    }

    setMute(name, isMuted) {
        this.muted[name] = isMuted;
    }

    setTrackMute(id, isMuted) {
        this.muted[id] = isMuted;
    }

    setKey(key) {
        this.currentKey = key;
    }

    setMetronome(enabled) {
        this.metronomeEnabled = enabled;
    }

    playMetronome(step, time) {
        if (!this.metronomeEnabled) return;
        // Play on beats 1, 2, 3, 4 (steps 0, 4, 8, 12)
        if (step % 4 === 0) {
            // Accent on beat 1 (step 0)
            const pitch = step === 0 ? "C5" : "C4";
            this.metronome.triggerAttackRelease(pitch, "32n", time);
        }
    }

    start(callback) {
        if (this.isPlaying) return;

        this.loop = new Tone.Sequence((time, step) => {
            callback(step, time);
        }, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], "16n").start(0);

        Tone.Transport.start();
        this.isPlaying = true;
    }

    stop() {
        if (!this.isPlaying) return;

        if (this.loop) {
            this.loop.dispose();
            this.loop = null;
        }

        Tone.Transport.stop();
        this.isPlaying = false;
        this.currentStep = 0;
    }

    playInstrument(name, time, extraData = null) {
        if (!this.instruments[name] || this.muted[name]) return;

        if (name === 'hihat') {
            this.instruments[name].triggerAttackRelease(200, "32n", time, 0.3);
        } else if (name === 'kick') {
            this.instruments[name].triggerAttackRelease("C1", "8n", time);
        } else if (name === 'snare') {
            this.instruments[name].triggerAttackRelease("8n", time);
        } else if (name === 'tom') {
            this.instruments[name].triggerAttackRelease("G2", "8n", time);
        } else if (name === 'bass') {
            const chord = extraData?.chord || 'I';
            const romanToDegree = { 'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5, 'vii': 6 };
            const degree = romanToDegree[chord] !== undefined ? romanToDegree[chord] : 0;
            const scaleIntervals = [0, 2, 4, 5, 7, 9, 11];
            const rootIndex = MUSICAL_KEYS.indexOf(this.currentKey);

            const chordRootIndex = (rootIndex + scaleIntervals[degree]) % 12;
            const chordType = DIATONIC_CHORDS[degree];
            const structure = CHORD_STRUCTURES[chordType];

            const notes = structure.map(interval => {
                const noteIndex = (chordRootIndex + interval) % 12;
                const octave = chordRootIndex + interval >= 12 ? 2 : 1;
                return `${MUSICAL_KEYS[noteIndex]}${octave}`;
            });

            this.instruments[name].triggerAttackRelease(notes, "8n", time);
        } else if (name === 'synth') {
            const chord = extraData?.chord || 'I';
            const length = extraData?.length || 1;
            const romanToDegree = { 'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5, 'vii': 6 };
            const degree = romanToDegree[chord] !== undefined ? romanToDegree[chord] : 0;
            const scaleIntervals = [0, 2, 4, 5, 7, 9, 11];
            const rootIndex = MUSICAL_KEYS.indexOf(this.currentKey);

            const chordRootIndex = (rootIndex + scaleIntervals[degree]) % 12;
            const chordType = DIATONIC_CHORDS[degree];
            const structure = CHORD_STRUCTURES[chordType];

            const notes = structure.map(interval => {
                const noteIndex = (chordRootIndex + interval) % 12;
                const octave = chordRootIndex + interval >= 12 ? 4 : 3;
                return `${MUSICAL_KEYS[noteIndex]}${octave}`;
            });

            // Calculate duration based on length (each step = 16th note)
            // length 1 = "16n", length 2 = "8n", length 4 = "4n", etc.
            const duration = length === 1 ? "16n" :
                           length === 2 ? "8n" :
                           length === 3 ? "8n." :
                           length === 4 ? "4n" :
                           length === 6 ? "4n." :
                           length === 8 ? "2n" :
                           length >= 16 ? "1n" :
                           `${16 / length}n`;

            this.instruments[name].triggerAttackRelease(notes, duration, time);
        } else if (name === 'sax') {
            const chord = extraData?.chord || 'I';
            const length = extraData?.length || 1;
            const romanToDegree = { 'I': 0, 'ii': 1, 'iii': 2, 'IV': 3, 'V': 4, 'vi': 5, 'vii': 6 };
            const degree = romanToDegree[chord] !== undefined ? romanToDegree[chord] : 0;
            const scaleIntervals = [0, 2, 4, 5, 7, 9, 11];
            const rootIndex = MUSICAL_KEYS.indexOf(this.currentKey);

            const chordRootIndex = (rootIndex + scaleIntervals[degree]) % 12;
            const chordType = DIATONIC_CHORDS[degree];
            const structure = CHORD_STRUCTURES[chordType];

            // Sax plays in octaves 4-5 (higher than synth)
            const notes = structure.map(interval => {
                const noteIndex = (chordRootIndex + interval) % 12;
                const octave = chordRootIndex + interval >= 12 ? 5 : 4;
                return `${MUSICAL_KEYS[noteIndex]}${octave}`;
            });

            // Calculate duration based on length (each step = 16th note)
            const duration = length === 1 ? "16n" :
                           length === 2 ? "8n" :
                           length === 3 ? "8n." :
                           length === 4 ? "4n" :
                           length === 6 ? "4n." :
                           length === 8 ? "2n" :
                           length >= 16 ? "1n" :
                           `${16 / length}n`;

            this.instruments[name].triggerAttackRelease(notes, duration, time);
        }
    }

    // --- LOOP RECORDING LOGIC ---

    async startRecording() {
        if (this.recorder.state !== "started") {
            this.recorder.start();
        }
    }

    async stopRecording(trackId) {
        if (this.recorder.state === "started") {
            const blob = await this.recorder.stop();
            const url = URL.createObjectURL(blob);

            if (this.customTracks[trackId]) {
                this.customTracks[trackId].player.dispose();
            }

            const player = new Tone.Player(url).toDestination();
            player.loop = false;

            const recordedBpm = Tone.Transport.bpm.value;
            this.customTracks[trackId] = { player, recordedBpm };

            return url;
        }
    }

    playCustomTrack(trackId, time) {
        const track = this.customTracks[trackId];
        if (track && track.player.loaded && !this.muted[trackId]) {
            const currentBpm = Tone.Transport.bpm.value;
            track.player.playbackRate = currentBpm / track.recordedBpm;
            track.player.start(time);
        }
    }

    deleteCustomTrack(trackId) {
        if (this.customTracks[trackId]) {
            this.customTracks[trackId].player.dispose();
            delete this.customTracks[trackId];
        }
    }

    setTrackVolume(trackId, volume) {
        const track = this.customTracks[trackId];
        if (track) {
            track.player.volume.value = volume;
        }
    }

    getWaveformData() {
        return this.waveform.getValue();
    }

    updateInstrumentParams(name, params) {
        if (!this.instruments[name]) return;
        const instrument = this.instruments[name];

        if (params.volume !== undefined) {
            instrument.volume.value = params.volume;
        }

        if (name === 'kick' || name === 'tom') {
            if (params.pitchDecay !== undefined) instrument.pitchDecay = params.pitchDecay;
            if (params.octaves !== undefined) instrument.octaves = params.octaves;
            if (params.decay !== undefined && instrument.envelope) instrument.envelope.decay = params.decay;
        } else if (name === 'snare') {
            if (params.decay !== undefined && instrument.envelope) instrument.envelope.decay = params.decay;
        } else if (name === 'hihat') {
            if (params.harmonicity !== undefined) instrument.harmonicity = params.harmonicity;
            if (params.decay !== undefined && instrument.envelope) instrument.envelope.decay = params.decay;
        } else if (name === 'bass') {
            // For PolySynth with MonoSynth, we need to iterate over voices if we want to change params of existing voices,
            // or just update the template for new voices.
            instrument.set({
                envelope: {
                    attack: params.attack !== undefined ? params.attack : instrument.options.envelope.attack,
                    decay: params.decay !== undefined ? params.decay : instrument.options.envelope.decay,
                    sustain: params.sustain !== undefined ? params.sustain : instrument.options.envelope.sustain
                },
                filterEnvelope: {
                    baseFrequency: params.filterFreq !== undefined ? params.filterFreq : instrument.options.filterEnvelope.baseFrequency
                }
            });
        } else if (name === 'synth') {
            // For PolySynth with Synth
            instrument.set({
                envelope: {
                    attack: params.attack !== undefined ? params.attack : instrument.options.envelope.attack,
                    decay: params.decay !== undefined ? params.decay : instrument.options.envelope.decay,
                    sustain: params.sustain !== undefined ? params.sustain : instrument.options.envelope.sustain,
                    release: params.release !== undefined ? params.release : instrument.options.envelope.release
                }
            });
        } else if (name === 'sax') {
            // For PolySynth with FMSynth
            instrument.set({
                harmonicity: params.harmonicity !== undefined ? params.harmonicity : instrument.options.harmonicity,
                modulationIndex: params.modulationIndex !== undefined ? params.modulationIndex : instrument.options.modulationIndex,
                envelope: {
                    attack: params.attack !== undefined ? params.attack : instrument.options.envelope.attack,
                    decay: params.decay !== undefined ? params.decay : instrument.options.envelope.decay,
                    sustain: params.sustain !== undefined ? params.sustain : instrument.options.envelope.sustain,
                    release: params.release !== undefined ? params.release : instrument.options.envelope.release
                }
            });
        }
    }

    getInstrumentParams(name) {
        if (!this.instruments[name]) return {};
        const inst = this.instruments[name];

        const params = {
            volume: inst.volume.value
        };

        if (name === 'kick' || name === 'tom') {
            params.pitchDecay = inst.pitchDecay;
            params.octaves = inst.octaves;
            params.decay = inst.envelope.decay;
        } else if (name === 'snare') {
            params.decay = inst.envelope.decay;
        } else if (name === 'hihat') {
            params.harmonicity = inst.harmonicity;
            params.decay = inst.envelope.decay;
        } else if (name === 'bass') {
            // Polysynth options access
            params.attack = inst.options.envelope.attack;
            params.decay = inst.options.envelope.decay;
            params.sustain = inst.options.envelope.sustain;
            params.filterFreq = inst.options.filterEnvelope.baseFrequency;
        } else if (name === 'synth') {
            // Polysynth options access
            params.attack = inst.options.envelope.attack;
            params.decay = inst.options.envelope.decay;
            params.sustain = inst.options.envelope.sustain;
            params.release = inst.options.envelope.release;
        } else if (name === 'sax') {
            // Polysynth with FMSynth options access
            params.harmonicity = inst.options.harmonicity;
            params.modulationIndex = inst.options.modulationIndex;
            params.attack = inst.options.envelope.attack;
            params.decay = inst.options.envelope.decay;
            params.sustain = inst.options.envelope.sustain;
            params.release = inst.options.envelope.release;
        }
        return params;
    }

    getAllInstrumentParams() {
        const allParams = {};
        Object.keys(this.instruments).forEach(name => {
            allParams[name] = this.getInstrumentParams(name);
        });
        return allParams;
    }

}

export const audio = new AudioEngine();
