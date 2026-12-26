import { useRef, useState } from 'react';

const STEPS = 16;
const CHORDS = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii'];

// Turn the per-step arrays into one entry per note
const toNotes = (pattern, lengths, chords) => {
    const starts = pattern.flatMap((on, i) => (on ? [i] : []));
    return starts.map((start, n) => ({
        start,
        length: Math.min(lengths[start] || 1, (starts[n + 1] ?? STEPS) - start),
        chord: chords[start] || 'I'
    }));
};

// What the row will look like once the note being drawn is dropped
const withDraft = (notes, draft) => [
    ...notes.flatMap(note => {
        if (note.start >= draft.start && note.start < draft.start + draft.length) return [];
        if (note.start < draft.start && note.start + note.length > draft.start) {
            return [{ ...note, length: draft.start - note.start }];
        }
        return [note];
    }),
    { ...draft, isDraft: true }
];

/**
 * A row of held notes (synth). Each note is a single block with one chord.
 * Click an empty step to add a note, drag to draw a longer one, drag an existing
 * note to resize it, click a note to remove it.
 */
const NoteTrack = ({ pattern, lengths, chords, currentStep, getChordName, onDraw, onChordChange }) => {
    const rowRef = useRef(null);
    const [drag, setDrag] = useState(null); // { anchor, end, chord, note, moved }

    const notes = toNotes(pattern, lengths, chords);

    const stepAt = (clientX) => {
        const { left, width } = rowRef.current.getBoundingClientRect();
        return Math.max(0, Math.min(STEPS - 1, Math.floor(((clientX - left) / width) * STEPS)));
    };

    const dragTo = (state, clientX) => {
        const step = stepAt(clientX);
        // An existing note is resized from its right edge, so it can't go past its own start
        const end = state.note ? Math.max(step, state.anchor) : step;
        return { ...state, end, moved: state.moved || step !== state.pressed };
    };

    const rangeOf = ({ anchor, end }) => [Math.min(anchor, end), Math.max(anchor, end)];

    const handlePointerDown = (e) => {
        if (e.button !== 0 || e.target.tagName === 'SELECT') return;
        const pressed = stepAt(e.clientX);
        const note = notes.find(n => pressed >= n.start && pressed < n.start + n.length);
        const anchor = note ? note.start : pressed;
        rowRef.current.setPointerCapture(e.pointerId);
        setDrag({ pressed, anchor, end: pressed, chord: chords[anchor] || 'I', note, moved: false });
    };

    const handlePointerMove = (e) => {
        if (drag) setDrag(dragTo(drag, e.clientX));
    };

    const handlePointerUp = (e) => {
        if (!drag) return;
        const final = dragTo(drag, e.clientX);
        setDrag(null);
        if (final.note && !final.moved) {
            onChordChange(final.note.start, 'OFF');
        } else {
            onDraw(...rangeOf(final), final.chord);
        }
    };

    let shown = notes;
    if (drag?.moved) {
        const [start, end] = rangeOf(drag);
        shown = withDraft(notes, { start, length: end - start + 1, chord: drag.chord });
    }

    return (
        <div
            ref={rowRef}
            className="steps note-row"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => setDrag(null)}
        >
            {pattern.map((_, i) => (
                <div
                    key={`step-${i}`}
                    className={`step note-cell ${currentStep === i ? 'playing' : ''}`}
                    style={{ gridColumn: i + 1 }}
                    title="Click to add a note, drag for a longer one"
                >
                    <div className="step-led"></div>
                </div>
            ))}

            {shown.map(({ start, length, chord, isDraft }) => {
                const isPlaying = currentStep >= start && currentStep < start + length;
                return (
                    <div
                        key={`note-${start}`}
                        className={`note-block ${length === 1 ? 'single' : ''} ${isDraft ? 'draft' : ''} ${isPlaying ? 'playing' : ''}`}
                        style={{ gridColumn: `${start + 1} / span ${length}` }}
                        title={`${getChordName(chord)}, ${length} ${length === 1 ? 'step' : 'steps'}. Drag to resize, click to remove`}
                    >
                        <span className="note-length">{length}</span>
                        <select
                            className="note-chord"
                            aria-label={`Chord for the note at step ${start + 1}`}
                            value={chord}
                            onChange={(e) => onChordChange(start, e.target.value)}
                        >
                            <option value="OFF">OFF</option>
                            {CHORDS.map(c => (
                                <option key={c} value={c}>{getChordName(c)}</option>
                            ))}
                        </select>
                    </div>
                );
            })}
        </div>
    );
};

export default NoteTrack;
