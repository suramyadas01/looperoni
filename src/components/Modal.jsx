import React, { useState, useEffect } from 'react';
import '../styles/Modal.css';

// Generic reusable modal component
const Modal = ({ isOpen, onClose, onConfirm, title, children, type = 'alert', confirmText = 'OK', cancelText = 'Cancel', showInput = false, inputPlaceholder = '', inputValue = '', onInputChange, danger = false }) => {
  const [localInputValue, setLocalInputValue] = useState(inputValue);

  useEffect(() => {
    if (isOpen) {
      setLocalInputValue(inputValue);
    }
  }, [isOpen, inputValue]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const value = e.target.value;
    setLocalInputValue(value);
    if (onInputChange) {
      onInputChange(value);
    }
  };

  const handleConfirm = () => {
    if (showInput) {
      onConfirm(localInputValue);
    } else {
      onConfirm();
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleConfirm();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal">
        <div className="modal-header">
          <h2>{title}</h2>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {children}

          {showInput && (
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="modal-input"
                placeholder={inputPlaceholder}
                value={localInputValue}
                onChange={handleInputChange}
                autoFocus
              />
            </form>
          )}
        </div>

        <div className="modal-footer">
          {type === 'confirm' ? (
            <>
              <button className="modal-btn cancel-btn" onClick={onClose}>
                {cancelText}
              </button>
              <button className={`modal-btn confirm-btn ${danger ? 'danger' : ''}`} onClick={handleConfirm}>
                {confirmText}
              </button>
            </>
          ) : type === 'prompt' ? (
            <>
              <button className="modal-btn cancel-btn" onClick={onClose}>
                {cancelText}
              </button>
              <button
                className="modal-btn confirm-btn"
                onClick={handleConfirm}
                disabled={showInput && !localInputValue.trim()}
              >
                {confirmText}
              </button>
            </>
          ) : (
            <button className="modal-btn confirm-btn" onClick={handleConfirm}>
              {confirmText}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
