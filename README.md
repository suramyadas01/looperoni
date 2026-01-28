# 🥁 looperoni

**looperoni** is a professional web-based drum machine and beat maker. Start making music in seconds with no downloads, no installation, no setup. Built for producers, content creators, and music enthusiasts who want instant access to professional-quality beats.

🌐 **Live App**: [studio.looperoni.com](https://studio.looperoni.com)
🏠 **Landing Page**: [looperoni.com](https://looperoni.com)

---

## ✨ Key Features

### Core Production Tools
- **16-Step Sequencer**: Classic drum machine grid with five instrument tracks (Kick, Snare, Hi-Hat, Tom, Bass)
- **Real-Time Audio Synthesis**: Powered by Tone.js with zero-latency playback
- **BPM Control**: Adjustable tempo from 60-200 BPM with live updates
- **Musical Key Selection**: Choose from all 12 musical keys (C through B with sharps)
- **Intelligent Bass Track**: Diatonic chord progressions (I, ii, iii, IV, V, vi, vii°) that automatically transpose to your selected key
- **Metronome**: Optional click track to stay in time
- **Individual Track Muting**: Solo or mute any instrument in real-time
- **Per-Track Volume Control**: Mix your beat with individual volume faders

### Sound Design
- **Professional Synthesis Controls**: Click any instrument name to open the tuning modal
- **Per-Instrument Parameters**:
  - **Kick**: Volume, Pitch Decay, Octaves, Decay
  - **Snare**: Volume, Decay
  - **Hi-Hat**: Volume, Harmonicity, Decay
  - **Tom**: Volume, Pitch Decay, Octaves, Decay
  - **Bass**: Volume, Attack, Decay, Sustain, Filter Frequency
- **Real-Time Updates**: Hear changes instantly as you adjust parameters
- **Test Sounds**: Preview instruments before applying changes

### Multi-Track Recording
- **Live Audio Recording**: Record vocals, instruments, or any audio through your microphone
- **Unlimited Tracks**: Add as many audio tracks as needed
- **Independent Volume Control**: Mix recorded tracks alongside drum patterns
- **Track Management**: Name, mute, and delete individual tracks

### Cloud Preset Management
- **Save to Cloud**: Store your custom beats with Supabase backend (requires free account)
- **Factory Presets**: 9 professionally crafted presets:
  - Basic Rock
  - Techno Drive
  - Hip Hop Vibe
  - Funky Break
  - Chicago Blues
  - Sad Blues
  - Melancholy
  - Smooth Jazz
  - Latin Groove
  - Chiptune
- **Import/Export**: Share presets as .rfpreset files
- **Preset Limit**: Free users can save up to 3 custom presets (can overwrite existing)
- **Full Pattern Storage**: Presets save patterns, instrument parameters, mute states, and bass chord progressions

### User Experience
- **Google OAuth**: Secure authentication with Google Sign-In
- **No Auth Wall**: Use the app immediately, sign up only when saving presets
- **Fullscreen Mode**: Distraction-free production environment
- **Mobile Optimized**: Responsive design with sliding Loop Library panel
- **Clear Sequence**: One-click button to reset all patterns
- **Keyboard Shortcuts**: Fast workflow with number keys (see below)
- **Beta Status**: Active development with continuous improvements

### Account Management
- **Profile Page**: Manage your account settings
- **Account Deletion**: GDPR-compliant data deletion (removes all presets and user data)
- **Privacy & Terms**: Transparent policies with beta disclaimers

---

## ⌨️ Keyboard Shortcuts

Quickly toggle instrument tracks without clicking:

| Key | Action |
|-----|--------|
| `1` | Toggle Kick |
| `2` | Toggle Snare |
| `3` | Toggle Hi-Hat |
| `4` | Toggle Tom |
| `5` | Toggle Bass |

*Note: Shortcuts are disabled when typing in input fields*

---

## 🛠️ Tech Stack

### Frontend
- **React 18**: Modern functional components with hooks
- **Vite**: Lightning-fast build tool and dev server
- **CSS Variables**: Dark theme with glassmorphism effects
- **React Icons**: Professional icon library (FaPlay, FaStop, FaExpand, etc.)

### Audio Engine
- **Tone.js**: Web Audio API framework for synthesis and scheduling
- **Real-Time Synthesis**: Low-latency drum sounds generated on the fly
- **Advanced Scheduling**: Precise 16th-note timing

### Backend & Auth
- **Supabase**: PostgreSQL database with real-time capabilities
- **Row Level Security (RLS)**: User data isolation
- **Google OAuth 2.0**: Secure authentication flow
- **Cloud Storage**: Persistent preset management

### Deployment
- **Production**: Hosted on modern CDN infrastructure
- **Environment Variables**: Secure credential management
- **HTTPS**: Encrypted connections

---

## 🚀 Quick Setup

Get the studio running on your local machine:

### Prerequisites
- Node.js 16+ and npm

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/looperoni.git
   cd looperoni
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   Navigate to `http://localhost:5173`

---

## 🎹 User Guide

### Getting Started

1. **Start Creating Immediately**
   - No account needed to start making beats
   - Click squares on the grid to add drum hits
   - Press Play to hear your pattern loop

2. **Adjust Tempo and Key**
   - Use the BPM slider (60-200) to set your tempo
   - Select a musical key from the dropdown (C through B)
   - Bass chords automatically transpose to stay in key

3. **Design Your Sound**
   - Click any instrument name (KICK, SNARE, etc.) to open tuning controls
   - Drag knobs up/down to adjust parameters
   - Click "Test Sound" to preview changes
   - Click outside the modal or "Close" to apply

### Working with Tracks

- **Mute/Unmute**: Click the M button on any track or use keyboard shortcuts (1-5)
- **Volume**: Adjust the volume slider on the right side of each track
- **Bass Chords**: Click chord labels on the Bass track to change progressions (I, ii, iii, IV, V, vi, vii°)

### Recording Audio

1. Click "Add Audio Track" in the Loop Library
2. Name your track
3. Click the record button (●) to start recording
4. Click stop (■) when finished
5. Adjust volume and mute as needed

### Preset Management

**Saving Presets** (requires account):
1. Create your beat and tune your sounds
2. Click "Save Current" in the Loop Library
3. Enter a name for your preset
4. Free users: 3 preset limit (can overwrite existing presets)

**Loading Presets**:
- Click any preset name in the Factory or User section
- Pattern, parameters, mute states, and bass chords are restored instantly

**Import/Export**:
- **Export**: Select a preset, click "Export", save as .rfpreset file
- **Import**: Click "Import", select a .rfpreset file from your computer

### Additional Features

- **Metronome**: Click the metronome icon (GiMetronome) to enable/disable click track
- **Clear Sequence**: Click eraser icon (FaEraser) to reset all patterns
- **Fullscreen**: Click expand icon (FaExpand) for distraction-free mode
- **Mobile Menu**: On mobile, click hamburger icon (FaBars) to access Loop Library

---

## 📐 Settings & Parameters

### Global Settings
| Setting | Range/Options | Description |
|---------|---------------|-------------|
| BPM | 60-200 | Beats per minute |
| Musical Key | C, C#, D, D#, E, F, F#, G, G#, A, A#, B | Root key for bass transposition |
| Metronome | On/Off | Click track on beats 1-4 |
| Fullscreen | On/Off | Hide browser UI |

### Instrument Parameters

**Kick Drum**:
- Volume: -∞ to 0 dB
- Pitch Decay: 0.01 to 0.1 (how fast pitch drops)
- Octaves: 2 to 12 (pitch sweep range)
- Decay: 0.1 to 1.0 (overall length)

**Snare Drum**:
- Volume: -∞ to 0 dB
- Decay: 0.1 to 1.0 (ring length)

**Hi-Hat**:
- Volume: -∞ to 0 dB
- Harmonicity: 1 to 10 (brightness/metallic quality)
- Decay: 0.03 to 0.3 (length)

**Tom**:
- Volume: -∞ to 0 dB
- Pitch Decay: 0.01 to 0.1 (pitch drop speed)
- Octaves: 1 to 6 (pitch sweep range)
- Decay: 0.1 to 1.0 (overall length)

**Bass Synth**:
- Volume: -∞ to 0 dB
- Attack: 0.001 to 0.1 (fade-in time)
- Decay: 0.05 to 0.5 (fade-out time)
- Sustain: 0 to 1.0 (held volume level)
- Filter Frequency: 50 to 2000 Hz (low-pass cutoff)

### Bass Chord Progressions
Each step can be set to a diatonic chord degree:
- **I** (Tonic - Major)
- **ii** (Supertonic - Minor)
- **iii** (Mediant - Minor)
- **IV** (Subdominant - Major)
- **V** (Dominant - Major)
- **vi** (Submediant - Minor)
- **vii°** (Leading Tone - Diminished)

Chords automatically transpose to match the selected musical key.

---

## 🎨 Interface Overview

### Header
- **Logo**: looperoni branding with BETA badge
- **Play/Stop**: Transport control
- **BPM Slider**: Tempo adjustment
- **Key Selector**: Musical key dropdown
- **Metronome**: Toggle click track
- **Clear**: Reset all sequences
- **Fullscreen**: Expand to full screen
- **Mobile Menu**: Toggle Loop Library (mobile only)

### Sequencer Grid
- **5 Instrument Rows**: Kick, Snare, Hi-Hat, Tom, Bass
- **16 Step Columns**: Quarter-note resolution (16th notes per bar)
- **Active Step Highlight**: Orange glow on current step during playback
- **Click to Toggle**: Add/remove hits
- **Mute Buttons**: M button on each track
- **Volume Sliders**: Per-track volume control
- **Instrument Names**: Click to open tuning modal

### Loop Library Panel
- **Factory Presets**: Built-in patterns
- **User Presets**: Your saved beats (requires account)
- **Save Current**: Store current pattern
- **Import/Export**: Share presets as files
- **Preset Counter**: Shows X/3 usage for free users

### Audio Tracks Section
- **Track List**: All recorded audio tracks
- **Add Track**: Create new recording track
- **Record/Stop**: Control recording per track
- **Volume**: Per-track audio volume
- **Mute**: Silence individual tracks
- **Delete**: Remove tracks

---

## 🔒 Privacy & Data

### Authentication
- Google OAuth 2.0 (secure, industry-standard)
- No passwords stored by looperoni
- Optional authentication (only required for saving presets)

### Data Storage
- User presets stored in Supabase PostgreSQL
- Row Level Security ensures users only access their own data
- Audio recordings are temporary (browser session only)

### GDPR Compliance
- Account deletion removes all user data and presets
- Privacy Policy and Terms of Service available on site
- Beta disclaimer informs users of ongoing development

### Free Tier Limits
- 3 saved presets per user
- Unlimited local use (no account required)
- All features available without payment

---

## 📝 Development

### Project Structure
```
looperoni/
├── src/
│   ├── audio/
│   │   └── AudioEngine.js       # Tone.js synthesis and scheduling
│   ├── components/
│   │   ├── DrumMachine.jsx      # Main app logic
│   │   ├── Header.jsx           # Top controls
│   │   ├── SequencerGrid.jsx    # 16-step grid
│   │   ├── PresetsPanel.jsx     # Loop library sidebar
│   │   ├── TuningModal.jsx      # Sound design modal
│   │   ├── Modal.jsx            # Reusable modal system
│   │   └── SavePresetModal.jsx  # Preset save dialog
│   ├── context/
│   │   └── AuthContext.jsx      # Google OAuth provider
│   ├── lib/
│   │   └── presetService.js     # Supabase API methods
│   ├── pages/
│   │   ├── Login.jsx            # Auth page
│   │   ├── Signup.jsx           # Registration
│   │   └── Profile.jsx          # Account management
│   ├── styles/
│   │   └── DrumMachine.css      # Main styling
│   ├── utils/
│   │   └── chordTransposer.js   # Musical key logic
│   ├── constants.js             # Presets, limits, keys
│   └── main.jsx                 # React entry point
├── public/
│   └── assets/                  # Images and static files
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

### Available Scripts

```bash
# Development
npm run dev          # Start dev server with hot reload

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

### Environment Variables

Required for full functionality:

```env
# Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# Google OAuth (configured in Supabase dashboard)
# No additional env vars needed - handled by Supabase Auth
```

---

## 🐛 Known Issues & Beta Status

looperoni is currently in **BETA**. This means:

- Features and functionality may change
- Some features are still in development
- User feedback actively shapes the product
- Database schema may evolve (with migrations)

**Current Limitations**:
- Free users limited to 3 saved presets
- Audio recording is session-only (not saved to cloud)
- Browser compatibility: Chrome/Edge recommended (Web Audio API)

---

## 🤝 Contributing

This is a private project during beta. If you'd like to contribute or provide feedback:

1. Visit [studio.looperoni.com/feedback](https://studio.looperoni.com/feedback)
2. Report issues or suggest features
3. Share your beats on social media with #looperoni

---

## 📄 License

Proprietary - All rights reserved
© 2026 looperoni

---

## 🙏 Acknowledgments

- **Tone.js**: For the incredible Web Audio framework
- **Supabase**: For backend infrastructure and auth
- **React Icons**: For the icon library
- **The music production community**: For inspiration and feedback

---

## 📞 Contact & Support

- **Website**: [looperoni.com](https://looperoni.com)
- **Studio**: [studio.looperoni.com](https://studio.looperoni.com)
- **Feedback**: Use the feedback form in the app
- **Legal**: [Privacy Policy](https://looperoni.com/privacy.html) | [Terms of Service](https://looperoni.com/terms.html)

---

**Ready to make music?** → [Launch Studio Now](https://studio.looperoni.com)
