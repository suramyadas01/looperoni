export const INITIAL_PATTERN = {
    kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
    snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
    hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    tom: [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    bass: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0]
};

export const INITIAL_MUTE_STATE = {
    kick: false,
    snare: false,
    hihat: false,
    tom: false,
    bass: false
};

export const INSTRUMENT_NAMES = ['kick', 'snare', 'hihat', 'tom', 'bass'];

export const PRESETS = {
    'Basic Rock': {
        bpm: 120,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.05, octaves: 10, decay: 0.4 },
            snare: { volume: -3, decay: 0.2 },
            hihat: { volume: -10, harmonicity: 5.1, decay: 0.1 },
            tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
            bass: { volume: -10, attack: 0.005, decay: 0.2, sustain: 0.4, filterFreq: 150 }
        },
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
        muteState: INITIAL_MUTE_STATE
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
        muteState: INITIAL_MUTE_STATE
    }
};

export const MUSICAL_KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
