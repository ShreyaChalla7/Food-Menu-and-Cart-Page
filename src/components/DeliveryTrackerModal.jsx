import React, { useState, useEffect, useRef } from 'react';

const STAGES = [
  { label: 'Order Confirmed', eta: '35 mins', progress: 0.1 },
  { label: 'Preparing in Kitchen', eta: '28 mins', progress: 0.35 },
  { label: 'Rider Picked Up', eta: '16 mins', progress: 0.68 },
  { label: 'Delivered', eta: 'Arrived', progress: 1 },
];

export default function DeliveryTrackerModal({ order, onClose }) {
  const [stageIndex, setStageIndex] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStageIndex((prev) => (prev < STAGES.length - 1 ? prev + 1 : prev));
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#F6F8F9';
    ctx.fillRect(0, 0, w, h);

    // Subtle street grid
    ctx.strokeStyle = '#DCE3E8';
    ctx.lineWidth = 2;
    for (let x = 36; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 32; y < h; y += 52) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Route polyline (Kitchen -> Customer)
    const start = { x: 48, y: 146 };
    const mid = { x: 195, y: 66 };
    const end = { x: 332, y: 122 };

    ctx.strokeStyle = '#3B1235';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.quadraticCurveTo(mid.x, mid.y, end.x, end.y);
    ctx.stroke();

    // Progress highlight in Turmeric
    const t = STAGES[stageIndex].progress;
    const rx = (1 - t) * (1 - t) * start.x + 2 * (1 - t) * t * mid.x + t * t * end.x;
    const ry = (1 - t) * (1 - t) * start.y + 2 * (1 - t) * t * mid.y + t * t * end.y;

    ctx.strokeStyle = '#FFC21A';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(rx, ry);
    ctx.stroke();

    // Kitchen marker
    ctx.fillStyle = '#3B1235';
    ctx.beginPath();
    ctx.arc(start.x, start.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3B1235';
    ctx.font = 'bold 12px "Anek Latin", sans-serif';
    ctx.fillText('Kitchen', start.x - 18, start.y + 24);

    // Destination marker
    ctx.fillStyle = '#1E7A3C';
    ctx.beginPath();
    ctx.arc(end.x, end.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1E7A3C';
    ctx.fillText('You', end.x - 10, end.y + 24);

    // Rider marker
    ctx.fillStyle = '#FFC21A';
    ctx.strokeStyle = '#3B1235';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(rx, ry, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }, [stageIndex]);

  if (!order) return null;
  const currentStage = STAGES[stageIndex];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="tracker-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="tracker-title" className="modal-title">Track #{order.id}</h2>
          <button type="button" className="modal-close" aria-label="Close tracker" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="map-canvas-wrap">
          <canvas ref={canvasRef} width={380} height={190} className="map-canvas" />
          <span className="map-caption">Simulated route map (no external maps SDK)</span>
        </div>

        <div className="tracker-status-banner">
          <strong>{currentStage.label}</strong>
          <span>ETA: {currentStage.eta}</span>
        </div>

        <div className="tracker-steps">
          {STAGES.map((st, idx) => (
            <div key={st.label} className={`tracker-step ${idx <= stageIndex ? 'done' : ''}`}>
              <span className="step-dot">{idx <= stageIndex ? '✓' : idx + 1}</span>
              <span>{st.label}</span>
            </div>
          ))}
        </div>

        <button type="button" className="btn-primary" style={{ marginTop: '14px' }} onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}
