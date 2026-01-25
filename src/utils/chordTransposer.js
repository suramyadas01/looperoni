// Intelligent chord transposition based on music theory principles

// Circle of fifths: C, G, D, A, E, B, F#/Gb, Db, Ab, Eb, Bb, F
const CIRCLE_OF_FIFTHS = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];

// Key characteristics: brightness (position on circle), preferred progressions
const KEY_CHARACTERISTICS = {
    'C': {
        brightness: 0, type: 'neutral', progressions: [
            ['I', 'IV', 'V', 'vi'],
            ['I', 'V', 'vi', 'IV'],
            ['I', 'vi', 'IV', 'V']
        ]
    },
    'G': {
        brightness: 1, type: 'bright', progressions: [
            ['I', 'V', 'vi', 'IV'],
            ['I', 'IV', 'V', 'I'],
            ['I', 'V', 'IV', 'vi']
        ]
    },
    'D': {
        brightness: 2, type: 'bright', progressions: [
            ['I', 'V', 'IV', 'vi'],
            ['I', 'IV', 'V', 'vi'],
            ['I', 'V', 'vi', 'IV']
        ]
    },
    'A': {
        brightness: 3, type: 'bright', progressions: [
            ['I', 'V', 'vi', 'IV'],
            ['I', 'IV', 'V', 'I'],
            ['I', 'V', 'IV', 'I']
        ]
    },
    'E': {
        brightness: 4, type: 'bright', progressions: [
            ['I', 'V', 'vi', 'IV'],
            ['I', 'IV', 'V', 'vi'],
            ['I', 'V', 'IV', 'vi']
        ]
    },
    'B': {
        brightness: 5, type: 'bright', progressions: [
            ['I', 'V', 'vi', 'IV'],
            ['I', 'IV', 'V', 'I'],
            ['I', 'V', 'IV', 'I']
        ]
    },
    'F#': {
        brightness: 6, type: 'bright', progressions: [
            ['I', 'V', 'vi', 'IV'],
            ['I', 'IV', 'V', 'vi'],
            ['I', 'V', 'IV', 'vi']
        ]
    },
    'Gb': {
        brightness: 6, type: 'warm', progressions: [
            ['I', 'IV', 'vi', 'V'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'V', 'vi']
        ]
    },
    'Db': {
        brightness: 7, type: 'warm', progressions: [
            ['I', 'IV', 'vi', 'V'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'V', 'I']
        ]
    },
    'Ab': {
        brightness: 8, type: 'warm', progressions: [
            ['I', 'IV', 'vi', 'V'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'V', 'vi']
        ]
    },
    'Eb': {
        brightness: 9, type: 'warm', progressions: [
            ['I', 'IV', 'V', 'vi'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'vi', 'V']
        ]
    },
    'Bb': {
        brightness: 10, type: 'warm', progressions: [
            ['I', 'IV', 'V', 'vi'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'vi', 'V']
        ]
    },
    'F': {
        brightness: 11, type: 'warm', progressions: [
            ['I', 'IV', 'V', 'vi'],
            ['I', 'vi', 'IV', 'V'],
            ['I', 'IV', 'vi', 'V']
        ]
    }
};

// Harmonic function of each Roman numeral
const HARMONIC_FUNCTIONS = {
    'I': 'tonic',
    'ii': 'subdominant',
    'iii': 'mediant',
    'IV': 'subdominant',
    'V': 'dominant',
    'vi': 'submediant',
    'vii': 'leading'
};

// Calculate distance between two keys on the circle of fifths
function getKeyDistance(fromKey, toKey) {
    const fromIndex = CIRCLE_OF_FIFTHS.indexOf(fromKey);
    const toIndex = CIRCLE_OF_FIFTHS.indexOf(toKey);

    if (fromIndex === -1 || toIndex === -1) return 0;

    const distance = Math.abs(toIndex - fromIndex);
    return Math.min(distance, 12 - distance); // Shortest path around the circle
}

// Analyze the harmonic pattern of a chord progression
function analyzeProgression(chords) {
    const functions = chords.map(chord => HARMONIC_FUNCTIONS[chord] || 'unknown');

    // Count occurrences of each function
    const functionCounts = {
        tonic: 0,
        subdominant: 0,
        dominant: 0,
        mediant: 0,
        submediant: 0,
        leading: 0
    };

    functions.forEach(func => {
        if (functionCounts[func] !== undefined) {
            functionCounts[func]++;
        }
    });

    return { functions, functionCounts };
}

// Find the best matching progression for a key based on harmonic analysis
function findBestProgression(targetKey, originalAnalysis) {
    const keyChar = KEY_CHARACTERISTICS[targetKey];
    if (!keyChar) return null;

    const { functionCounts } = originalAnalysis;

    // Score each available progression based on how well it matches the original's harmonic content
    let bestProgression = keyChar.progressions[0];
    let bestScore = -1;

    keyChar.progressions.forEach(progression => {
        const progAnalysis = analyzeProgression(progression);
        let score = 0;

        // Score based on matching harmonic functions
        Object.keys(functionCounts).forEach(func => {
            const originalCount = functionCounts[func];
            const progCount = progAnalysis.functionCounts[func];
            score += Math.min(originalCount, progCount) * 2; // Reward matches
            score -= Math.abs(originalCount - progCount); // Penalize differences
        });

        if (score > bestScore) {
            bestScore = score;
            bestProgression = progression;
        }
    });

    return bestProgression;
}

// Intelligently transpose a chord progression from one key to another
export function transposeChordProgression(chords, fromKey, toKey) {
    // If keys are the same, no transposition needed
    if (fromKey === toKey) return chords;

    // If no chords or invalid keys, return original
    if (!chords || chords.length === 0) return chords;
    if (!KEY_CHARACTERISTICS[fromKey] || !KEY_CHARACTERISTICS[toKey]) return chords;

    const distance = getKeyDistance(fromKey, toKey);

    // For very close keys (1 step), keep the same progression
    if (distance <= 1) {
        return chords;
    }

    // Analyze the original progression
    const originalAnalysis = analyzeProgression(chords);

    // Find the best matching progression for the new key
    const baseProgression = findBestProgression(toKey, originalAnalysis);

    if (!baseProgression) return chords;

    // Create a new 16-step progression by repeating the base pattern
    const newChords = [];
    for (let i = 0; i < chords.length; i++) {
        const patternIndex = i % baseProgression.length;
        newChords.push(baseProgression[patternIndex]);
    }

    return newChords;
}

// Get a variation of the current progression (for adding musical interest)
export function getProgressionVariation(chords, key) {
    if (!KEY_CHARACTERISTICS[key]) return chords;

    const keyChar = KEY_CHARACTERISTICS[key];
    const currentAnalysis = analyzeProgression(chords);

    // Find a different progression that's still harmonically similar
    const alternatives = keyChar.progressions.filter(prog => {
        return JSON.stringify(prog) !== JSON.stringify(chords.slice(0, prog.length));
    });

    if (alternatives.length === 0) return chords;

    // Pick a random alternative
    const variation = alternatives[Math.floor(Math.random() * alternatives.length)];

    // Extend to 16 steps
    const newChords = [];
    for (let i = 0; i < chords.length; i++) {
        const patternIndex = i % variation.length;
        newChords.push(variation[patternIndex]);
    }

    return newChords;
}
