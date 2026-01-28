import React from 'react';
import { FaExpand, FaMusic, FaEraser } from 'react-icons/fa';
import { GiMetronome } from 'react-icons/gi';
import '../styles/Walkthrough.css';

const Walkthrough = () => {
    return (
        <div className="walkthrough-container">
            <header className="docs-header">
                <h1>looperoni User Guide</h1>
                <p>Learn how to create beats with the studio.</p>
            </header>

            {/* Getting Started */}
            <section className="docs-section">
                <h2>🚀 Getting Started</h2>
                <ol>
                    <li>Click squares on the grid to add drum hits</li>
                    <li>Press the <strong>Play</strong> button to hear your loop</li>
                    <li>Adjust <strong>BPM</strong> (60-200) to change tempo</li>
                    <li>Select a <strong>Musical Key</strong> to harmonize the bass track</li>
                </ol>
            </section>

            {/* The Sequencer Grid */}
            <section className="docs-section">
                <h2>1. The Sequencer Grid</h2>
                <div className="illustration grid-illustration">
                    <div className="fake-row">
                        <div className="fake-label">KICK</div>
                        <div className="fake-steps">
                            {[1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 0].map((n, i) => (
                                <div key={i} className={`fake-step ${n ? 'active' : ''}`}></div>
                            ))}
                        </div>
                    </div>
                </div>
                <p>
                    The grid represents a <strong>16-step bar</strong> with 5 instrument tracks:
                </p>
                <ul>
                    <li><strong>KICK</strong> - Bass drum</li>
                    <li><strong>SNARE</strong> - Snare drum</li>
                    <li><strong>HIHAT</strong> - Hi-hat cymbals</li>
                    <li><strong>TOM</strong> - Tom drum</li>
                    <li><strong>BASS</strong> - Synth bass with chord progressions</li>
                </ul>
                <p>
                    <strong>Click any step</strong> to toggle it on or off. Active steps light up in orange.
                    During playback, watch the current step glow as it moves across the grid.
                </p>
            </section>

            {/* Sound Design */}
            <section className="docs-section">
                <h2>2. Sound Design</h2>
                <div className="illustration knob-illustration">
                    <div className="fake-knob">
                        <div className="knob-line"></div>
                    </div>
                    <span>Click & Drag</span>
                </div>
                <p>
                    <strong>Click on any Instrument Name</strong> (e.g. "KICK", "SNARE") to open the Tuning Modal
                    and sculpt your sound with synthesis controls like Volume, Decay, Pitch, Attack, and Filter.
                </p>
                <div className="tip-box">
                    <strong>💡 Pro Tip:</strong> Click "Test Sound" to preview your changes before applying them!
                </div>
            </section>

            {/* Track Controls */}
            <section className="docs-section">
                <h2>3. Track Controls</h2>

                <h3>Keyboard Shortcuts</h3>
                <p>Quickly toggle instrument tracks with number keys:</p>
                <div className="keyboard-shortcuts">
                    <table>
                        <thead>
                            <tr>
                                <th>Key</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td><kbd>1</kbd></td><td>Toggle Kick</td></tr>
                            <tr><td><kbd>2</kbd></td><td>Toggle Snare</td></tr>
                            <tr><td><kbd>3</kbd></td><td>Toggle Hi-Hat</td></tr>
                            <tr><td><kbd>4</kbd></td><td>Toggle Tom</td></tr>
                            <tr><td><kbd>5</kbd></td><td>Toggle Bass</td></tr>
                        </tbody>
                    </table>
                </div>

                <h3>Volume Control</h3>
                <p>
                    Each track has an individual volume slider on the right.
                    Use these to balance your mix.
                </p>
            </section>

            {/* Bass Chord Progressions */}
            <section className="docs-section">
                <h2>4. Bass Chord Progressions</h2>
                <p>
                    The Bass track supports <strong>diatonic chord progressions</strong> that automatically
                    transpose to your selected musical key. Click any chord label to cycle through options:
                    <strong> I, ii, iii, IV, V, vi, vii°</strong>
                </p>
                <div className="tip-box">
                    <strong>💡 Popular Progressions:</strong>
                    <ul>
                        <li><strong>I - V - vi - IV</strong> (Pop progression)</li>
                        <li><strong>I - IV - V - I</strong> (Classic rock)</li>
                        <li><strong>ii - V - I</strong> (Jazz turnaround)</li>
                    </ul>
                </div>
            </section>

            {/* Global Controls */}
            <section className="docs-section">
                <h2>5. Global Controls</h2>

                <h3>BPM Slider</h3>
                <p>
                    Adjust tempo from <strong>60 to 200 BPM</strong>. Changes apply instantly during playback.
                </p>

                <h3><FaMusic className="icon-inline" /> Musical Key Selector</h3>
                <p>
                    Choose from all 12 musical keys (C, C#, D, D#, E, F, F#, G, G#, A, A#, B).
                    Bass chord progressions automatically transpose to stay in key.
                </p>

                <h3><GiMetronome className="icon-inline" /> Metronome</h3>
                <p>
                    Click the metronome icon to enable a click track for timing.
                </p>

                <h3><FaEraser className="icon-inline" /> Clear Sequence</h3>
                <p>
                    Click the eraser icon to reset all patterns to empty.
                </p>

                <h3><FaExpand className="icon-inline" /> Fullscreen Mode</h3>
                <p>
                    Click the expand icon for a distraction-free environment.
                    Exit fullscreen by pressing <kbd>Esc</kbd>.
                </p>
            </section>

            {/* Audio Recording */}
            <section className="docs-section">
                <h2>6. Audio Recording</h2>
                <p>
                    Record live audio (vocals, instruments, samples) alongside your drum patterns:
                </p>
                <ol>
                    <li>Open the <strong>Loop Library</strong> panel</li>
                    <li>Click <strong>"Add Audio Track"</strong></li>
                    <li>Name your track</li>
                    <li>Click the <strong>record button (●)</strong> to start</li>
                    <li>Click <strong>stop (■)</strong> when finished</li>
                </ol>
                <p>
                    Each audio track has independent volume and mute controls.
                </p>
            </section>

            {/* Presets & Loops */}
            <section className="docs-section">
                <h2>7. Presets & Loop Library</h2>

                <h3>Factory Presets</h3>
                <p>
                    Load professionally crafted patterns for instant inspiration.
                    Choose from Rock, Techno, Hip Hop, Blues, Jazz, Latin, and more in the Loop Library.
                </p>

                <h3>Saving Custom Presets</h3>
                <p><strong>Requires account (free):</strong></p>
                <ol>
                    <li>Create your beat and tune your sounds</li>
                    <li>Click <strong>"Save Current"</strong> in the Loop Library</li>
                    <li>Enter a name for your preset</li>
                    <li>Your pattern, parameters, and bass chords are saved to the cloud</li>
                </ol>
                <div className="warning-box">
                    <strong>Free Tier:</strong> Save up to 3 custom presets. When at limit, overwrite existing presets or delete one to save a new one.
                </div>

                <h3>Import/Export Presets</h3>
                <ul>
                    <li><strong>Export:</strong> Select a preset, click "Export", save as .rfpreset file</li>
                    <li><strong>Import:</strong> Click "Import", select a .rfpreset file to load it</li>
                </ul>
            </section>

            {/* Troubleshooting */}
            <section className="docs-section">
                <h2>8. Troubleshooting</h2>

                <h3>No Sound / Playback Issues</h3>
                <ul>
                    <li>Check your browser and system volume</li>
                    <li>Use Chrome or Edge for best compatibility</li>
                    <li>Verify steps are active (orange highlights on grid)</li>
                    <li>Try refreshing the page if audio engine freezes</li>
                </ul>

                <h3>Cannot Save Presets</h3>
                <ul>
                    <li>Sign in with Google to enable cloud saving</li>
                    <li>Check if you've reached the 3-preset limit</li>
                    <li>Verify internet connection</li>
                </ul>

                <h3>Recording Not Working</h3>
                <ul>
                    <li>Grant microphone permissions when prompted</li>
                    <li>Check browser privacy settings</li>
                    <li>Ensure microphone is connected</li>
                </ul>
            </section>

            {/* Footer */}
            <section className="docs-footer">
                <h2>Ready to Make Music?</h2>
                <p>
                    Now that you know the tools, it's time to create!
                </p>
                <div className="footer-links">
                    <a href="/studio" className="btn-primary">Back to Studio</a>
                </div>
            </section>
        </div>
    );
};

export default Walkthrough;
