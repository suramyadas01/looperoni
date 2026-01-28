export const INSTRUMENT_NAMES = ['kick', 'snare', 'hihat', 'tom', 'bass'];

export const INITIAL_MUTE_STATE = {
    kick: false,
    snare: false,
    hihat: false,
    tom: false,
    bass: false,
};

export const INITIAL_PATTERN = {
    kick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    hihat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    bass: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
};

export const PRESETS = {
    'Basic Rock': {
        bpm: 120,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV'],
        muteState: INITIAL_MUTE_STATE
    },
    'Techno Drive': {
        bpm: 130,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
            tom: [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
            bass: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V'],
        muteState: INITIAL_MUTE_STATE
    },
    'Hip Hop Vibe': {
        bpm: 90,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'IV', 'IV', 'I', 'I', 'I', 'I', 'V', 'V', 'V', 'V'],
        muteState: INITIAL_MUTE_STATE
    },
    'Funky Break': {
        bpm: 105,
        pattern: {
            kick: [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            bass: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V', 'I', 'I', 'I', 'I'],
        muteState: INITIAL_MUTE_STATE
    },
    'Chicago Blues': {
        bpm: 60,
        pattern: {
            kick: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            tom: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'IV', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'V', 'I', 'I', 'I', 'I'],
        muteState: INITIAL_MUTE_STATE
    },
    'Sad Blues': {
        bpm: 70,

        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
            bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
        },

        params: {
            kick: { volume: -2, pitchDecay: 0.08, octaves: 8, decay: 0.5 },
            snare: { volume: -4, decay: 0.35 },
            hihat: { volume: -12, harmonicity: 4.0, decay: 0.12 },
            tom: { volume: -6, pitchDecay: 0.1, octaves: 3, decay: 0.6 },
            bass: {
                volume: -8,
                attack: 0.01,
                decay: 0.3,
                sustain: 0.5,
                filterFreq: 110
            }
        },

        // Minor-blues–flavored diatonic progression
        bassChords: [
            'vi', 'vi', 'vi', 'vi', 'ii', 'ii', 'vi', 'vi', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'V', 'vi'],

        muteState: INITIAL_MUTE_STATE
    },

    'Melancholy': {
        bpm: 65,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            bass: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0]
        },
        params: {
            kick: { volume: -8, pitchDecay: 0.02, octaves: 6, decay: 0.8 },
            snare: { volume: -12, decay: 0.4 },
            hihat: { volume: -18, harmonicity: 3, decay: 0.15 },
            tom: { volume: -14, pitchDecay: 0.03, octaves: 2, decay: 0.6 },
            bass: { volume: -10, attack: 0.05, decay: 0.3, sustain: 0.4, filterFreq: 800 }
        },
        bassChords: ['vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'I', 'I', 'I', 'I', 'V', 'V', 'V', 'V'],
        muteState: { kick: false, snare: false, hihat: false, tom: false, bass: false }
    },

    'Smooth Jazz': {
        bpm: 90,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            hihat: [1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0],
            tom: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['ii', 'ii', 'V', 'V', 'I', 'I', 'vi', 'vi', 'ii', 'ii', 'V', 'V', 'I', 'I', 'vi', 'vi'],
        muteState: INITIAL_MUTE_STATE
    },
    'Latin Groove': {
        bpm: 110,
        pattern: {
            kick: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
            snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
            hihat: [1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
            tom: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
            bass: [1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
        bassChords: ['I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'V', 'I', 'I', 'IV', 'IV', 'V', 'IV', 'I', 'I'],
        muteState: INITIAL_MUTE_STATE
    },
    'Chiptune': {
        bpm: 140,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
            snare: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
            hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            tom: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0],
            bass: [1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
        },
        params: {
            kick: { volume: -2, pitchDecay: 0.01, octaves: 12, decay: 0.15 },
            snare: { volume: -4, decay: 0.08 },
            hihat: { volume: -14, harmonicity: 8, decay: 0.03 },
            tom: { volume: -4, pitchDecay: 0.02, octaves: 6, decay: 0.12 },
            bass: { volume: -8, attack: 0.001, decay: 0.1, sustain: 0.2, filterFreq: 2000 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'V', 'V', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V'],
        muteState: INITIAL_MUTE_STATE
    }
};

export const MUSICAL_KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const DIATONIC_CHORDS = ['Maj', 'Min', 'Min', 'Maj', 'Maj', 'Min', 'Dim'];

export const CHORD_STRUCTURES = {
    'Maj': [0, 4, 7],      // Root, Major Third, Perfect Fifth
    'Min': [0, 3, 7],      // Root, Minor Third, Perfect Fifth
    'Dim': [0, 3, 6],      // Root, Minor Third, Diminished Fifth
    'Maj7': [0, 4, 7, 11],
    'Min7': [0, 3, 7, 10],
    'Dom7': [0, 4, 7, 10]
};

export const INITIAL_BASS_CHORDS = Array(16).fill('I');

export const USER_TIER_LIMITS = {
  FREE: {
    MAX_PRESETS: 3,
    TIER_NAME: 'Free'
  },
  PREMIUM: {
    MAX_PRESETS: 50,  // Future use
    TIER_NAME: 'Premium'
  }
};

export const DEFAULT_USER_TIER = 'FREE';
