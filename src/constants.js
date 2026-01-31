export const INSTRUMENT_NAMES = ['kick', 'snare', 'hihat', 'tom', 'bass', 'synth', 'sax'];

export const INITIAL_MUTE_STATE = {
    kick: false,
    snare: false,
    hihat: false,
    tom: false,
    bass: false,
    synth: false,
    sax: false,
};

export const INITIAL_PATTERN = {
    kick: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    snare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    hihat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    bass: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    synth: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    sax: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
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
        muteState: { kick: false, snare: false, hihat: false, tom: false, bass: false, synth: false, sax: false }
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
    'Old School': {
    bpm: 117,
    pattern: {
        kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
        snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
        tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
    },
    params: {
        kick: { volume: 0, pitchDecay: 0.05, octaves: 8, decay: 0.3 },
        snare: { volume: -2, decay: 0.25 },
        hihat: { volume: -8, harmonicity: 5.1, decay: 0.08 },
        tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
        bass: { volume: -8, attack: 0.01, decay: 0.15, sustain: 0.5, filterFreq: 180 }
    },
    bassChords: ['I', 'I', 'IV', 'IV', 'V', 'V', 'I', 'I', 'I', 'I', 'IV', 'IV', 'V', 'V', 'I', 'I'],
    muteState: INITIAL_MUTE_STATE
    },

    'Dubstep': {
    bpm: 96,
    pattern: {
        kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
        snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
        tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        bass: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
    },
    params: {
        kick: { volume: 0, pitchDecay: 0.03, octaves: 6, decay: 0.25 },
        snare: { volume: -4, decay: 0.15 },
        hihat: { volume: -12, harmonicity: 5.1, decay: 0.05 },
        tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
        bass: { volume: -6, attack: 0.001, decay: 0.1, sustain: 0.3, filterFreq: 120 }
    },
    bassChords: ['vi', 'vi', 'IV', 'IV', 'I', 'I', 'V', 'V', 'vi', 'vi', 'IV', 'IV', 'I', 'I', 'V', 'V'],
    muteState: INITIAL_MUTE_STATE
},

'Desi HipHop': {
    bpm: 85,
    pattern: {
        kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        hihat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
        tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
        bass: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
    },
    params: {
        kick: { volume: -2, pitchDecay: 0.04, octaves: 7, decay: 0.35 },
        snare: { volume: -5, decay: 0.2 },
        hihat: { volume: -14, harmonicity: 5.1, decay: 0.06 },
        tom: { volume: -6, pitchDecay: 0.08, octaves: 3, decay: 0.3 },
        bass: { volume: -8, attack: 0.01, decay: 0.2, sustain: 0.4, filterFreq: 100 }
    },
    bassChords: ['I', 'I', 'V', 'V', 'vi', 'vi', 'IV', 'IV', 'I', 'I', 'V', 'V', 'vi', 'vi', 'IV', 'IV'],
    muteState: INITIAL_MUTE_STATE
},

'Double Beat': {
    bpm: 95,
    pattern: {
        kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
        snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
        tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
    },
    params: {
        kick: { volume: 0, pitchDecay: 0.03, octaves: 6, decay: 0.2 },
        snare: { volume: -3, decay: 0.18 },
        hihat: { volume: -16, harmonicity: 5.1, decay: 0.03 },
        tom: { volume: -2, pitchDecay: 0.05, octaves: 4, decay: 0.4 },
        bass: { volume: -6, attack: 0.001, decay: 0.12, sustain: 0.3, filterFreq: 130 }
    },
    bassChords: ['IV', 'IV', 'vi', 'vi', 'I', 'I', 'V', 'V', 'IV', 'IV', 'vi', 'vi', 'I', 'I', 'V', 'V'],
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
    },

    // PREMIUM PRESETS
    'Dreamy Nights': {
        bpm: 75,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            synth: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            sax: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
        },
        params: {
            kick: { volume: -10, pitchDecay: 0.02, octaves: 6, decay: 0.8 },
            snare: { volume: -15, decay: 0.5 },
            hihat: { volume: -20, harmonicity: 3, decay: 0.2 },
            tom: { volume: -14, pitchDecay: 0.03, octaves: 2, decay: 0.6 },
            bass: { volume: -14, attack: 0.08, decay: 0.4, sustain: 0.6, filterFreq: 600 },
            synth: { volume: -10, attack: 0.15, decay: 0.8, sustain: 0.7, release: 2.0 },
            sax: { volume: -8, modulationIndex: 8, harmonicity: 1.5, attack: 0.1, decay: 0.6, sustain: 0.7, release: 1.5 }
        },
        bassChords: ['vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'I', 'I', 'I', 'I', 'V', 'V', 'V', 'V'],
        synthChords: ['vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'I', 'I', 'I', 'I', 'V', 'V', 'V', 'V'],
        synthLengths: [8, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0],
        saxChords: ['IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'I'],
        saxLengths: [0, 0, 0, 0, 6, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Future Bass': {
        bpm: 140,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
            synth: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            sax: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: 0, pitchDecay: 0.02, octaves: 8, decay: 0.25 },
            snare: { volume: -5, decay: 0.2 },
            hihat: { volume: -14, harmonicity: 6, decay: 0.05 },
            tom: { volume: -4, pitchDecay: 0.03, octaves: 4, decay: 0.3 },
            bass: { volume: -8, attack: 0.001, decay: 0.15, sustain: 0.3, filterFreq: 180 },
            synth: { volume: -9, attack: 0.01, decay: 0.25, sustain: 0.4, release: 0.6 },
            sax: { volume: -6, modulationIndex: 10, harmonicity: 1.2, attack: 0.05, decay: 0.3, sustain: 0.5, release: 0.8 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV'],
        synthChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV'],
        synthLengths: [2, 0, 0, 0, 3, 0, 0, 0, 2, 0, 0, 0, 4, 0, 0, 0],
        saxChords: ['I', 'I', 'V', 'V', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi'],
        saxLengths: [0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Ambient Chill': {
        bpm: 90,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            synth: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            sax: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: -12, pitchDecay: 0.03, octaves: 5, decay: 0.9 },
            snare: { volume: -18, decay: 0.6 },
            hihat: { volume: -22, harmonicity: 2, decay: 0.25 },
            tom: { volume: -16, pitchDecay: 0.04, octaves: 2, decay: 0.8 },
            bass: { volume: -16, attack: 0.1, decay: 0.5, sustain: 0.7, filterFreq: 1200 },
            synth: { volume: -12, attack: 0.2, decay: 1.0, sustain: 0.8, release: 2.5 },
            sax: { volume: -10, modulationIndex: 6, harmonicity: 1.8, attack: 0.15, decay: 0.8, sustain: 0.8, release: 2.0 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV'],
        synthChords: ['I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV'],
        synthLengths: [8, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0],
        saxChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V'],
        saxLengths: [0, 0, 0, 0, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Epic Trailer': {
        bpm: 100,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            tom: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
            bass: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            synth: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            sax: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: 2, pitchDecay: 0.04, octaves: 10, decay: 0.5 },
            snare: { volume: -2, decay: 0.4 },
            hihat: { volume: -12, harmonicity: 4, decay: 0.15 },
            tom: { volume: 0, pitchDecay: 0.06, octaves: 5, decay: 0.5 },
            bass: { volume: -6, attack: 0.02, decay: 0.3, sustain: 0.6, filterFreq: 80 },
            synth: { volume: -8, attack: 0.1, decay: 0.6, sustain: 0.7, release: 1.5 },
            sax: { volume: -5, modulationIndex: 12, harmonicity: 1.0, attack: 0.08, decay: 0.5, sustain: 0.8, release: 1.8 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi'],
        synthChords: ['I', 'I', 'I', 'I', 'I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'V', 'V', 'V', 'V'],
        synthLengths: [16, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        saxChords: ['vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi'],
        saxLengths: [0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Synthwave Cruise': {
        bpm: 115,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
            synth: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            sax: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: -2, pitchDecay: 0.03, octaves: 7, decay: 0.3 },
            snare: { volume: -6, decay: 0.25 },
            hihat: { volume: -15, harmonicity: 5.5, decay: 0.08 },
            tom: { volume: -4, pitchDecay: 0.04, octaves: 4, decay: 0.35 },
            bass: { volume: -9, attack: 0.002, decay: 0.18, sustain: 0.35, filterFreq: 160 },
            synth: { volume: -10, attack: 0.02, decay: 0.3, sustain: 0.5, release: 0.8 },
            sax: { volume: -7, modulationIndex: 9, harmonicity: 1.3, attack: 0.04, decay: 0.35, sustain: 0.6, release: 1.0 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V'],
        synthChords: ['I', 'I', 'I', 'I', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V'],
        synthLengths: [4, 0, 0, 0, 4, 0, 0, 0, 4, 0, 0, 0, 4, 0, 0, 0],
        saxChords: ['I', 'I', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV', 'IV'],
        saxLengths: [0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Tropical Vibes': {
        bpm: 105,
        pattern: {
            kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            tom: [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
            bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0, 0],
            synth: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            sax: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: -3, pitchDecay: 0.04, octaves: 7, decay: 0.3 },
            snare: { volume: -5, decay: 0.18 },
            hihat: { volume: -16, harmonicity: 6, decay: 0.04 },
            tom: { volume: -6, pitchDecay: 0.05, octaves: 3, decay: 0.25 },
            bass: { volume: -10, attack: 0.003, decay: 0.15, sustain: 0.3, filterFreq: 220 },
            synth: { volume: -11, attack: 0.01, decay: 0.2, sustain: 0.35, release: 0.5 },
            sax: { volume: -8, modulationIndex: 11, harmonicity: 1.4, attack: 0.03, decay: 0.25, sustain: 0.5, release: 0.7 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV'],
        synthChords: ['I', 'I', 'I', 'I', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'IV', 'IV', 'IV', 'IV'],
        synthLengths: [2, 0, 0, 0, 1, 0, 2, 0, 3, 0, 0, 0, 2, 0, 0, 0],
        saxChords: ['I', 'I', 'I', 'V', 'V', 'V', 'V', 'V', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi', 'vi'],
        saxLengths: [0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
    },

    'Midnight Blues': {
        bpm: 72,
        pattern: {
            kick: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
            snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
            hihat: [0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
            tom: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
            bass: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
            synth: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            sax: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        },
        params: {
            kick: { volume: -2, pitchDecay: 0.06, octaves: 8, decay: 0.5 },
            snare: { volume: -6, decay: 0.35 },
            hihat: { volume: -14, harmonicity: 4.5, decay: 0.15 },
            tom: { volume: -8, pitchDecay: 0.08, octaves: 3, decay: 0.5 },
            bass: { volume: -8, attack: 0.01, decay: 0.3, sustain: 0.5, filterFreq: 120 },
            synth: { volume: -14, attack: 0.1, decay: 0.6, sustain: 0.7, release: 1.5 },
            sax: { volume: -6, modulationIndex: 14, harmonicity: 1.8, attack: 0.12, decay: 0.7, sustain: 0.8, release: 1.8 }
        },
        bassChords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'I', 'I', 'I', 'I', 'I'],
        synthChords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'I', 'I', 'V', 'IV', 'I', 'I', 'I', 'I', 'I', 'I'],
        synthLengths: [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        saxChords: ['I', 'I', 'I', 'I', 'IV', 'IV', 'IV', 'IV', 'V', 'V', 'V', 'V', 'I', 'I', 'I', 'I'],
        saxLengths: [0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        muteState: INITIAL_MUTE_STATE,
        premium: true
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

// Synth note lengths - tracks how many steps each note should sustain
// 0 = no note, 1 = single step, 2+ = held across multiple steps
export const INITIAL_SYNTH_LENGTHS = Array(16).fill(0);

// Sax note lengths - tracks how many steps each note should sustain
export const INITIAL_SAX_LENGTHS = Array(16).fill(0);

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
