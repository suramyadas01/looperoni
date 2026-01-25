import React, { useRef, useEffect } from 'react';

const WaveformVisualizer = ({ getData, isRecording, color = '#ff4444' }) => {
    const canvasRef = useRef(null);
    const requestRef = useRef();

    const draw = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const data = getData();
        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;

        const sliceWidth = width / data.length;
        let x = 0;

        for (let i = 0; i < data.length; i++) {
            const v = data[i] * 0.5; // scaling
            const y = (v + 0.5) * height;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

            x += sliceWidth;
        }

        ctx.stroke();
        requestRef.current = requestAnimationFrame(draw);
    };

    useEffect(() => {
        if (isRecording) {
            requestRef.current = requestAnimationFrame(draw);
        } else {
            cancelAnimationFrame(requestRef.current);
            const canvas = canvasRef.current;
            if (canvas) {
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
        }
        return () => cancelAnimationFrame(requestRef.current);
    }, [isRecording]);

    return (
        <canvas
            ref={canvasRef}
            width={300}
            height={60}
            className="waveform-canvas"
        />
    );
};

export default WaveformVisualizer;
