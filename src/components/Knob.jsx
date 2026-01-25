import React, { useState, useEffect, useRef } from 'react';
import '../styles/Knob.css';

const Knob = ({ min, max, value, onChange, size = 60, label, step = 1, unit = '' }) => {
    const [isDragging, setIsDragging] = useState(false);
    const startY = useRef(null);
    const startValue = useRef(null);
    // Calculate rotation: map value to -135deg (min) to 135deg (max)
    const percent = (value - min) / (max - min);
    const rotation = -135 + (percent * 270);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!isDragging) return;
            e.preventDefault();

            const deltaY = startY.current - e.clientY;
            // Sensitivity: 100px drag = full range ? 
            // Let's make it so 200px covers the full range roughly
            const range = max - min;
            const change = (deltaY / 200) * range;

            let newValue = startValue.current + change;

            // Clap to step
            if (step) {
                newValue = Math.round(newValue / step) * step;
            }

            // Clamp min/max
            newValue = Math.min(Math.max(newValue, min), max);

            // Avoid excessive updates if value hasn't effectively changed due to step
            if (newValue !== value) {
                onChange(newValue);
            }
        };

        const handleMouseUp = () => {
            setIsDragging(false);
            document.body.style.cursor = 'default';
        };

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
            document.body.style.cursor = 'grabbing';
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging, max, min, step, value, onChange]);

    const handleMouseDown = (e) => {
        setIsDragging(true);
        startY.current = e.clientY;
        startValue.current = value;
    };

    return (
        <div className="knob-container">
            <div
                className={`knob-outer ${isDragging ? 'dragging' : ''}`}
                style={{ width: size, height: size }}
                onMouseDown={handleMouseDown}
            >
                <div
                    className="knob-inner"
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    <div className="knob-marker"></div>
                </div>

                {/* Optional: SVG ring for value indication */}
                <svg className="knob-ring" width={size} height={size}>
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={(size / 2) - 5}
                        stroke="#333"
                        strokeWidth="4"
                        fill="none"
                    />
                    {/* We could add a progress arc here but rotation is usually enough for MVP */}
                </svg>
            </div>
            <div className="knob-label">{label}</div>
            <div className="knob-value">{Math.round(value * 100) / 100}{unit}</div>
        </div>
    );
};

export default Knob;
