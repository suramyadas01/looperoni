import React from 'react';
import { FaFileImport, FaFileExport, FaTimes } from 'react-icons/fa';
import { PRESETS } from '../constants';

const PresetsPanel = ({ selectedPreset, onLoadPreset, customPresets, onSavePreset, onDeletePreset, onImportPreset, onExportPreset, onClose, presetLimitInfo }) => {
    return (
        <div className="presets-panel">
            <button className="mobile-close-btn" onClick={onClose} title="Close">
                <FaTimes />
            </button>
            <div className="panel-header">
                <h3>LOOP LIBRARY</h3>
                <div className="preset-actions">
                    {presetLimitInfo && (
                        <div className="preset-count">
                            <span className={presetLimitInfo.count >= presetLimitInfo.max ? 'at-limit' : ''}>
                                {presetLimitInfo.count}/{presetLimitInfo.max}
                            </span>
                        </div>
                    )}
                    <button className="save-btn" onClick={onSavePreset}>
                        Save Current
                    </button>
                </div>
            </div>

            <div className="preset-list">
                <div className="preset-group">
                    <h4>FACTORY</h4>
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

                {Object.keys(customPresets).length > 0 && (
                    <div className="preset-group">
                        <h4>USER</h4>
                        {Object.keys(customPresets).map(name => (
                            <div key={name} className="preset-item-wrapper" style={{ position: 'relative', display: 'flex', gap: '5px' }}>
                                <button
                                    className={`preset-btn custom ${selectedPreset === name ? 'active' : ''}`}
                                    onClick={() => onLoadPreset(name, true)}
                                    style={{ flex: 1 }}
                                >
                                    {name}
                                </button>
                                <button
                                    className="delete-preset-btn"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        onDeletePreset(name);
                                    }}
                                    title="Delete Preset"
                                >
                                    ×
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="import-export-controls footer">
                <button className="import-btn" onClick={onImportPreset}>
                    <FaFileImport /> Import
                </button>
                <button className="export-btn" onClick={onExportPreset}>
                    <FaFileExport /> Export
                </button>
            </div>
        </div>
    );
};

export default PresetsPanel;
