import React, { useState, useEffect, useRef } from 'react';
import '../styles/Knob.css';

const Knob = ({ min, max, value, onChange, size = 80, label, step = 1, unit = '' }) => {
    const [isDragging, setIsDragging] = useState(false);
    const startY = useRef(null);
    const startValue = useRef(null);
    // Calculate rotation: map value to -135deg (min) to 135deg (max)
    const percent = (value - min) / (max - min);
    const rotation = -135 + (percent * 270);

    useEffect(() => {
        const handleMove = (clientY) => {
            const deltaY = startY.current - clientY;
            const range = max - min;
            const change = (deltaY / 200) * range;

            let newValue = startValue.current + change;

            if (step) {
                newValue = Math.round(newValue / step) * step;
            }

            newValue = Math.min(Math.max(newValue, min), max);

            if (newValue !== value) {
                onChange(newValue);
            }
        };

        const handleMouseMove = (e) => {
            if (!isDragging) return;
            e.preventDefault();
            handleMove(e.clientY);
        };

        const handleTouchMove = (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const touch = e.touches[0];
            if (touch) {
                handleMove(touch.clientY);
            }
        };

        const handleEnd = () => {
            setIsDragging(false);
            document.body.style.cursor = 'default';
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleEnd);
            window.addEventListener('touchmove', handleTouchMove, { passive: false });
            window.addEventListener('touchend', handleEnd);
            document.body.style.cursor = 'grabbing';
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleEnd);
            window.removeEventListener('touchmove', handleTouchMove);
            window.removeEventListener('touchend', handleEnd);
        };
    }, [isDragging, max, min, step, value, onChange]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        startY.current = e.clientY;
        startValue.current = value;
    };

    const handleTouchStart = (e) => {
        const touch = e.touches[0];
        if (touch) {
            setIsDragging(true);
            startY.current = touch.clientY;
            startValue.current = value;
        }
    };

    return (
        <div className="knob-container">
            <div className="knob-info">
                <div className="knob-label">{label}</div>
                <div className="knob-value">{Math.round(value * 10) / 10}{unit}</div>
            </div>
            <div
                className={`knob-outer ${isDragging ? 'dragging' : ''}`}
                style={{ width: size, height: size }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
            >
                <div
                    className="knob-inner"
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    <div className="knob-marker"></div>
                </div>

                <svg className="knob-ring" width={size} height={size}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={(size / 2) - 5}
                        stroke="#333"
                        strokeWidth="4"
                        fill="none"
                    />
                </svg>
            </div>
        </div>
    );
};

export default Knob;
