import React, { useState, useEffect } from 'react';
import '../styles/Modal.css';
import '../styles/SavePresetModal.css';

const SavePresetModal = ({ isOpen, onClose, onSave, existingPresets, isAtLimit, currentCount, maxPresets }) => {
  const [presetName, setPresetName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPresetName('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!presetName.trim()) return;

    if (isAtLimit && !existingPresets.includes(presetName)) {
      // This will be shown via a modal in the parent component
      onClose();
      return;
    }

    onSave(presetName.trim());
    setPresetName('');
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>Save Preset</h2>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {isAtLimit ? (
            <div className="modal-warning">
              <p>
                You've saved <strong>{currentCount}/{maxPresets}</strong> presets (Free plan limit).
              </p>
              <p style={{ marginTop: '8px' }}>
                To save, enter the name of an existing preset to overwrite it, or delete a preset first.
              </p>

              {existingPresets.length > 0 && (
                <div className="existing-presets-list">
                  <h4>Your Presets:</h4>
                  <ul>
                    {existingPresets.map(name => (
                      <li key={name} onClick={() => setPresetName(name)}>
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <p>
              Presets used: <strong style={{ color: 'var(--accent-primary)' }}>{currentCount}/{maxPresets}</strong>
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              className="modal-input"
              placeholder="Enter preset name..."
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              autoFocus
            />
          </form>
        </div>

        <div className="modal-footer">
          <button className="modal-btn cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button className="modal-btn confirm-btn" onClick={handleSubmit} disabled={!presetName.trim()}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SavePresetModal;
