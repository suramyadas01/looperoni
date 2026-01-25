import React from 'react';
import '../styles/Walkthrough.css';

const Walkthrough = () => {
    return (
        <div className="walkthrough-container">
            <header className="docs-header">
                <h1>RhythmForge User Manual</h1>
                <p>Master your beat-making workflow.</p>
            </header>

            <section className="docs-section">
                <h2>1. The Sequencer Grid</h2>
                <div className="illustration grid-illustration">
                    <div className="fake-row">
                        <div className="fake-label">KICK</div>
                        <div className="fake-steps">
                            {[1, 0, 0, 0, 1, 0, 0, 1].map((n, i) => (
                                <div key={i} className={`fake-step ${n ? 'active' : ''}`}></div>
                            ))}
                        </div>
                    </div>
                </div>
                <p>
                    The grid represents a 16-step bar. Each row corresponds to an instrument.
                    <strong> Click a step</strong> to toggle it on or off. Steps light up when active.
                </p>
            </section>

            <section className="docs-section">
                <h2>2. Sound Design</h2>
                <div className="illustration knob-illustration">
                    <div className="fake-knob">
                        <div className="knob-line"></div>
                    </div>
                    <span>Click & Drag</span>
                </div>
                <p>
                    Want to customize your sound? <strong>Click on any Instrument Label</strong> (e.g. "SNARE") to open the Tuning Matrix.
                    Use the premium rotary knobs to adjust:
                </p>
                <ul>
                    <li><strong>Decay:</strong> How long the sound lasts.</li>
                    <li><strong>Pitch/Tone:</strong> The frequency or character of the sound.</li>
                    <li><strong>Filter:</strong> Cutoff frequency for the bass synth.</li>
                </ul>
            </section>

            <section className="docs-section">
                <h2>3. Presets & Loops</h2>
                <p>
                    Stuck for inspiration? Use the <strong>Loop Library</strong> on the right.
                    Instantly load professional patterns for Rock, Techno, Hip Hop, and more.
                </p>
            </section>
        </div>
    );
};

export default Walkthrough;
