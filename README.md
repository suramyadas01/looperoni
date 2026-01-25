# 🥁 RhythmForge

RhythmForge is a high-fidelity, web-based drum machine designed for producers, beat-makers, and anyone who loves sound design. It combines a classic 16-step sequencer with modern synthesis control and a persistent preset management system.

## ✨ Key Features

- **Studio-Grade Sequencer**: 16-step sequencer for Kick, Snare, Hi-Hat, Tom, and Bass.
- **Dynamic Sound Design**: Real-time instrument tuning with independent knobs for volume, decay, pitch, and more.
- **Smart Presets**: 
    - Save your custom beats alongside their exact instrument parameters and mute states.
    - Delete user-created presets to keep your library clean.
    - Factory presets included for instant inspiration.
- **Premium Aesthetics**: Ultra-wide responsive layout (98% width) with a sleek dark-mode interface and glassmorphism effects.
- **Integrated User Guide**: In-app walkthrough explaining sequencer logic and synthesis parameters.

## 🛠️ Tech Stack

- **Framework**: React.js
- **Audio Engine**: Tone.js (Web Audio API)
- **Styling**: Modern CSS with CSS Variables and Animations
- **Icons**: React Icons (FaPlay, FaStop)

## 🚀 Quick Setup

Get the studio running on your local machine in seconds:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/rhythmforge.git
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. **Open in browser**:
   Navigate to `http://localhost:5173` (or the port shown in your terminal).

## 🎹 How to Use

### 1. Create a Beat
- **Sequence**: Click any square on the grid to toggle a drum hit.
- **BPM**: Use the slider in the header to change the playback speed.
- **Transport**: Press the **Play/Stop** button to start or pause the loop.

### 2. Design Your Sound
- **Tune**: Click the **Instrument Name** (e.g., "KICK") on the left to open the **Tuning Modal**.
- **Knobs**: Click and drag up/down on the knobs to adjust parameters like Volume, Decay, or Tone.
- **Mute**: Use the checkboxes next to each track to enable or disable them in real-time.

### 3. Manage Your Library
- **Save**: Dial in a perfect sound and pattern, then click **Save Current** in the Loop Library. Enter a name to keep it forever.
- **Load**: Click any preset in the "FACTORY" or "USER" section to instantly restore the pattern and all instrument settings.
- **Delete**: Remove custom presets using the **×** button in the User section.

---
*Created with ❤️ for Advanced Agentic Coding.*
