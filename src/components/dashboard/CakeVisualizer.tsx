'use client';

import { useRef, useEffect, useMemo } from 'react';
import { CRISIS_THRESHOLD } from '@/types/database';
import gsap from 'gsap';

interface CakeVisualizerProps {
  expenses: number;
  isCrisisMode: boolean;
}

export default function CakeVisualizer({ expenses, isCrisisMode }: CakeVisualizerProps) {
  const needleRef = useRef<SVGLineElement>(null);
  
  const percentage = Math.min((expenses / CRISIS_THRESHOLD) * 100, 100);
  // 270° sweep: starts at 225° (bottom-left), ends at -45° (bottom-right)
  // In our coordinate system: start angle = 135°, end angle = 405° (or 135 + 270)
  const startAngle = 135; // degrees from 12 o'clock, going clockwise
  const sweepAngle = 270;
  const needleAngleDeg = startAngle + (percentage / 100) * sweepAngle;

  const cx = 150, cy = 150, r = 110; // gauge center & radius

  // Convert degrees to radians (from top, clockwise)
  const degToRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
  const polarToXY = (deg: number, radius: number) => ({
    x: cx + radius * Math.cos(degToRad(deg)),
    y: cy + radius * Math.sin(degToRad(deg)),
  });

  // Build arc path
  const arcPath = useMemo(() => {
    const s = polarToXY(startAngle, r);
    const e = polarToXY(startAngle + sweepAngle, r);
    return `M ${s.x} ${s.y} A ${r} ${r} 0 1 1 ${e.x} ${e.y}`;
  }, []);

  // Value arc length
  const totalArcLen = (sweepAngle / 360) * 2 * Math.PI * r; // ~518
  const valueLen = (percentage / 100) * totalArcLen;

  // Ticks & labels
  const majorValues = [0, 500000, 1000000, 1500000, 2000000, 2500000, 3000000];

  const tickElements = useMemo(() => {
    const elements = [];
    for (let i = 0; i <= 30; i++) {
      const frac = i / 30;
      const angle = startAngle + frac * sweepAngle;
      const isMajor = i % 5 === 0;
      const majorIdx = i / 5;
      const isRedZone = i >= 25;

      const inner = polarToXY(angle, isMajor ? r - 16 : r - 10);
      const outer = polarToXY(angle, r);
      const labelPos = polarToXY(angle, r - 28);

      elements.push(
        <g key={i}>
          <line
            x1={inner.x} y1={inner.y}
            x2={outer.x} y2={outer.y}
            stroke={isRedZone ? '#FF1801' : isMajor ? '#a3a3a3' : '#404040'}
            strokeWidth={isMajor ? 2.5 : 1.5}
          />
          {isMajor && majorValues[majorIdx] !== undefined && (
            <text
              x={labelPos.x} y={labelPos.y}
              textAnchor="middle"
              dominantBaseline="central"
              className="tick-text"
              fill={isRedZone ? '#FF1801' : '#525252'}
            >
              {majorValues[majorIdx] >= 1000000
                ? `${(majorValues[majorIdx] / 1000000).toFixed(1)}M`
                : majorValues[majorIdx] >= 1000
                  ? `${majorValues[majorIdx] / 1000}K`
                  : '0'}
            </text>
          )}
        </g>
      );
    }
    return elements;
  }, []);

  // Needle endpoint
  const needleEnd = polarToXY(needleAngleDeg, r - 20);

  useEffect(() => {
    if (needleRef.current) {
      const target = polarToXY(needleAngleDeg, r - 20);
      gsap.to(needleRef.current, {
        attr: { x2: target.x, y2: target.y },
        duration: 1.5,
        ease: 'power2.out',
      });
    }
  }, [needleAngleDeg]);

  // Track limit marker
  const limitOuter = polarToXY(startAngle + sweepAngle, r + 4);
  const limitInner = polarToXY(startAngle + sweepAngle, r - 18);

  return (
    <div className="tach-container">
      {/* Header */}
      <div className="tach-header">
        <span className="tach-title">EXPENDITURE ENGINE</span>
        <span className={`tach-status ${isCrisisMode ? 'status-red' : 'status-ok'}`}>
          {isCrisisMode ? 'TRACK LIMIT EXCEEDED' : 'WITHIN LIMITS'}
        </span>
      </div>

      {/* Gauge */}
      <div className="tach-gauge-wrapper">
        <svg viewBox="0 0 300 280" className={`gauge-svg ${isCrisisMode ? 'gauge-crisis' : ''}`}>
          {/* Background arc */}
          <path d={arcPath} fill="none" stroke="#262626" strokeWidth="10" strokeLinecap="butt" />
          
          {/* Value arc */}
          <path
            d={arcPath}
            fill="none"
            stroke={isCrisisMode ? '#FF1801' : '#00E5FF'}
            strokeWidth="10"
            strokeLinecap="butt"
            strokeDasharray={`${valueLen} ${totalArcLen}`}
            className="value-arc"
          />

          {/* Ticks & labels */}
          {tickElements}

          {/* Track limit marker */}
          <line
            x1={limitOuter.x} y1={limitOuter.y}
            x2={limitInner.x} y2={limitInner.y}
            stroke="#FF1801" strokeWidth="3"
          />

          {/* Needle */}
          <line
            ref={needleRef}
            x1={cx} y1={cy}
            x2={polarToXY(startAngle, r - 20).x}
            y2={polarToXY(startAngle, r - 20).y}
            stroke="white" strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx={cx} cy={cy} r="5" fill="white" />
          <circle cx={cx} cy={cy} r="2" fill="#101010" />

          {/* Center readout */}
          <text x={cx} y={cy + 38} textAnchor="middle" className="readout-val">
            {percentage.toFixed(0)}
          </text>
          <text x={cx + 28} y={cy + 32} textAnchor="start" className="readout-pct">
            %
          </text>
        </svg>

        {/* Track Limit label */}
        <div className="track-limit-label">
          <span className="limit-line" />
          <span className="limit-text">TRACK LIMIT: Rp 3,000,000</span>
        </div>
      </div>

      {/* Bottom data strip */}
      <div className="tach-data-strip">
        <div className="data-cell">
          <span className="data-label">CURRENT SPEND</span>
          <span className="data-value">Rp {expenses.toLocaleString('id-ID')}</span>
        </div>
        <div className="data-cell">
          <span className="data-label">BUDGET CEILING</span>
          <span className="data-value">Rp {CRISIS_THRESHOLD.toLocaleString('id-ID')}</span>
        </div>
        <div className="data-cell">
          <span className="data-label">REMAINING</span>
          <span className={`data-value ${isCrisisMode ? 'data-red' : 'data-blue'}`}>
            Rp {Math.max(0, CRISIS_THRESHOLD - expenses).toLocaleString('id-ID')}
          </span>
        </div>
      </div>

      {/* Crisis flash overlay */}
      {isCrisisMode && <div className="crisis-flash" />}

      <style jsx>{`
        .tach-container {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .tach-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .tach-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }
        .tach-status {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          padding: 0.25rem 0.6rem;
          border: 1px solid;
        }
        .status-ok {
          color: var(--accent-primary);
          border-color: rgba(0, 229, 255, 0.3);
        }
        .status-red {
          color: var(--danger);
          border-color: var(--danger);
          animation: blink-status 0.8s infinite;
        }
        @keyframes blink-status {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .tach-gauge-wrapper {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem 1.5rem 1rem;
        }

        .gauge-svg {
          width: 100%;
          max-width: 340px;
          height: auto;
        }
        .gauge-crisis {
          animation: gauge-pulse 1.5s infinite;
        }
        @keyframes gauge-pulse {
          0%, 100% { filter: none; }
          50% { filter: drop-shadow(0 0 20px rgba(255, 24, 1, 0.4)); }
        }

        .value-arc {
          transition: stroke-dasharray 1.5s ease-out, stroke 0.3s;
        }

        .track-limit-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.75rem;
        }
        .limit-line {
          width: 20px;
          height: 2px;
          background: var(--danger);
        }
        .limit-text {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          color: var(--danger);
          letter-spacing: 0.08em;
        }

        .tach-data-strip {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid var(--border-color);
        }
        .data-cell {
          padding: 0.85rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          border-right: 1px solid var(--border-color);
        }
        .data-cell:last-child { border-right: none; }
        .data-label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }
        .data-value {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          font-weight: 700;
          font-style: italic;
          color: var(--text-primary);
        }
        .data-blue { color: var(--accent-primary); }
        .data-red { color: var(--danger); }

        .crisis-flash {
          position: absolute;
          inset: 0;
          background: rgba(255, 24, 1, 0.05);
          pointer-events: none;
          animation: red-pulse 2s infinite;
        }
        @keyframes red-pulse {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>

      <style jsx global>{`
        .tick-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          font-weight: 600;
        }
        .readout-val {
          font-family: 'JetBrains Mono', monospace;
          font-size: 42px;
          font-weight: 800;
          font-style: italic;
          fill: white;
        }
        .readout-pct {
          font-family: 'JetBrains Mono', monospace;
          font-size: 16px;
          font-weight: 600;
          fill: #525252;
        }
      `}</style>
    </div>
  );
}
