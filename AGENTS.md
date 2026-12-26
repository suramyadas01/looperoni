# AGENTS.md

Guidance for AI coding agents working on looperoni, a browser-based drum machine and step sequencer. It is a client-only React app: audio is synthesized in the browser with Tone.js, and Supabase handles accounts, saved presets and feedback.

## Commands

Requires Node.js 20 or newer.

```bash
npm ci            # install dependencies
npm run dev       # dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint      # ESLint
```

There is no test suite. Before finishing a change, run `npm run build` and try the change in the browser. `npm run lint` already reports existing problems (17 when this file was written), so compare against `master` and don't add new ones.

## Stack

- React 19, plain JavaScript (`.jsx`), no TypeScript
- Vite 5, React Router 7
- Tone.js 15 for synthesis and scheduling
- Supabase for auth and data
- Plain CSS in `src/styles/`, using the CSS variables in `src/index.css`

## Where things live

| Path | Purpose |
|---|---|
| `src/components/DrumMachine.jsx` | Main screen. Owns the pattern, chord, mute, volume and preset state |
| `src/components/SequencerGrid.jsx` | The instrument rows and audio tracks |
| `src/components/NoteTrack.jsx` | Row of held notes (synth): draw, resize, remove, change chord |
| `src/components/TuningModal.jsx` | Sound controls for each instrument |
| `src/components/PresetsPanel.jsx` | Loop Library: factory, premium and user presets |
| `src/audio/AudioEngine.js` | All Tone.js code, exported as the single `audio` instance |
| `src/constants.js` | Instruments, factory presets, keys, chords and tier limits |
| `src/utils/chordTransposer.js` | Chord changes when the musical key changes |
| `src/context/AuthContext.jsx` | Auth state and actions, read with `useAuth()` |
| `src/lib/presetService.js` | Reads and writes the `user_presets` table |
| `src/pages/` | Login, signup, profile, feedback and user guide |

## How the sequencer works

- A pattern is one bar of 16 steps, each a 16th note. `pattern[instrument]` is an array of sixteen `0`/`1` values.
- Instruments are `kick`, `snare`, `hihat`, `tom`, `bass` and `synth`, in the order given by `INSTRUMENT_NAMES`.
- Bass and synth chords are Roman numerals (`I`, `ii`, `iii`, `IV`, `V`, `vi`, `vii`), stored per step and resolved to notes in the current key by the audio engine.
- A held synth note is a `1` at its first step, with its length in steps in `synthLengths` at the same index. The steps it covers are `0` in both arrays. Only the chord at the first step is played.
- Synth notes must not overlap. Drawing a note shortens an earlier one that would run into it.

## Conventions and pitfalls

- **Keep Tone.js in `AudioEngine.js`.** Components call methods on `audio`.
- **The playback callback must read refs, not state.** It is created once when playback starts, so state read inside it goes stale. Mirror new sequencer state into a ref, as `patternRef` and `synthChordsRef` do.
- **Schedule sounds with the `time` argument** passed to the callback, never with `setTimeout`.
- **Express step durations as `{ '16n': steps }`.** Fractional strings such as `"3.2n"` are read by Tone.js as seconds.
- **Use `??` for numeric defaults.** `0` is a valid value for several controls, and `||` replaces it.
- **Saved presets must keep loading.** Users have presets that lack newer fields or contain removed instruments. Fill gaps from the `INITIAL_*` constants and ignore unknown keys.
- **Browsers block audio until the user interacts with the page.** Autoplay warnings in the console before the first click are expected.

### Adding or removing an instrument

Update all of these together:

1. `src/constants.js`: `INSTRUMENT_NAMES`, `INITIAL_MUTE_STATE`, `INITIAL_PATTERN`, and the presets
2. `src/audio/AudioEngine.js`: the instrument, its volume and mute defaults, `playInstrument`, `updateInstrumentParams` and `getInstrumentParams`
3. `src/components/DrumMachine.jsx`: default volume, keyboard shortcut and any extra state
4. `src/components/TuningModal.jsx`: its controls

### Adding a field to presets

`DrumMachine.jsx` handles presets in several places. Update every one: load, save, export, and both parts of import (the saved copy and the immediate load).

## Environment and secrets

Copy the values into a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Without them the sequencer still works, but sign-in, saved presets and feedback do not.

- Never commit `.env`, keys or tokens.
- Everything prefixed `VITE_` is included in the public browser bundle. Never put a Supabase service role key or any other secret there.
- SQL migrations are kept out of git and run by hand in the Supabase dashboard. Don't assume a schema change has been applied.

## Git and deployment

- `master` is the main branch. Do feature work on a branch and merge it into `master`.
- `release` appears to be the deployment branch for AWS Amplify, and its `amplify.yml` differs from the one on `master`. Keep the `release` version when merging.
- Don't push or merge to `release` unless the owner explicitly asks for a deployment.
