import React from 'react';
import { PRESETS } from '../constants';

const PresetsPanel = ({ selectedPreset, onLoadPreset }) => {
    return (
        <div className="presets-panel">
            <h3>LOOP LIBRARY</h3>
            <div className="preset-list">
                {Object.keys(PRESETS).map(name => (
                    <button
                        key={name}
                        className={`preset-btn ${selectedPreset === name ? 'active' : ''}`}
                        onClick={() => onLoadPreset(name)}
                    >
                        {name}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PresetsPanel;
