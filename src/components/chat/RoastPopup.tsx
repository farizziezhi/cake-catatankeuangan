'use client';

import { useEffect, useState } from 'react';

interface RoastPopupProps {
  show: boolean;
  onClose: () => void;
  expenses: number;
}

export default function RoastPopup({ show, onClose }: RoastPopupProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (show) setActive(true);
  }, [show]);

  if (!show) return null;

  return (
    <div className="redflag-overlay">
      {/* Glitching Red Flag */}
      <div className="redflag-icon">🚩</div>

      {/* Main Panel */}
      <div className="redflag-panel">
        <div className="redflag-header">
          <span className="header-flash">⚠</span>
          <span className="header-text">RED FLAG — TRACK LIMITS EXCEEDED</span>
          <span className="header-flash">⚠</span>
        </div>

        <div className="redflag-body">
          <p className="radio-msg">"BOX, BOX, BOX! STOP SPENDING, IDIOT!"</p>
          <p className="radio-msg-sub">"TRACK LIMITS EXCEEDED. YOU ARE UNDER INVESTIGATION FOR EXCEEDING FINANCIAL REGULATIONS."</p>
        </div>

        <button className="acknowledge-btn" onClick={() => {
          setActive(false);
          onClose();
        }}>
          [ACKNOWLEDGED — RETURN TO PIT WALL]
        </button>
      </div>

      <style jsx>{`
        .redflag-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: rgba(20, 0, 0, 0.95);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          padding: 2rem;
          animation: red-flash 0.5s ease-out;
        }
        @keyframes red-flash {
          0% { background: rgba(255, 24, 1, 0.4); }
          100% { background: rgba(20, 0, 0, 0.95); }
        }

        .redflag-icon {
          font-size: 5rem;
          animation: flag-glitch 0.3s infinite;
        }
        @keyframes flag-glitch {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-2px, 1px); }
          50% { transform: translate(2px, -1px); }
          75% { transform: translate(-1px, -1px); }
          100% { transform: translate(0, 0); }
        }

        .redflag-panel {
          width: 100%;
          max-width: 520px;
          background: var(--bg-card);
          border: 2px solid var(--danger);
          display: flex;
          flex-direction: column;
        }

        .redflag-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 0.75rem 1.5rem;
          background: var(--danger);
          color: white;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          animation: header-blink 0.8s infinite;
        }
        @keyframes header-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .header-flash { font-size: 1rem; }

        .redflag-body {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: center;
        }
        .radio-msg {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--danger);
          letter-spacing: 0.03em;
          line-height: 1.3;
        }
        .radio-msg-sub {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.06em;
          line-height: 1.6;
        }

        .acknowledge-btn {
          padding: 0.85rem 1.5rem;
          background: transparent;
          border: none;
          border-top: 1px solid var(--border-color);
          color: var(--text-muted);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          cursor: pointer;
          transition: color 0.1s, background 0.1s;
        }
        .acknowledge-btn:hover {
          background: rgba(255, 24, 1, 0.1);
          color: var(--danger);
        }
      `}</style>
    </div>
  );
}
