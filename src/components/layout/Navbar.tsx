'use client';

import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import Link from 'next/link';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const { mode } = useTheme();

  return (
    <nav className="navbar-container">
      <div className="navbar-inner">
        {/* Left: Brand */}
        <div className="navbar-brand">
          <Link href="/dashboard" className="brand-link">
            CAKE<span className="brand-dot">.</span>
          </Link>
          <span className="brand-sub">RACE ENGINEERED EDITION</span>
        </div>

        {/* Center: Status */}
        <div className="navbar-center">
          <div className={`status-indicator ${mode === 'crisis' ? 'status-red' : 'status-nominal'}`}>
            <span className="status-dot" />
            <span className="status-text">
              {mode === 'healthy' ? 'ALL SYSTEMS NOMINAL' : '⚠ RED FLAG — TRACK LIMITS EXCEEDED'}
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="navbar-right">
          {user && (
            <button className="logout-btn" onClick={signOut}>
              [LOGOUT]
            </button>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar-container {
          position: fixed;
          top: 0; left: 0; width: 100%;
          z-index: 100;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-primary);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 1.5rem;
          height: 48px;
        }
        .navbar-brand {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
        }
        .brand-link {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-decoration: none;
          color: var(--text-primary);
        }
        .brand-dot {
          color: var(--accent-primary);
        }
        .brand-sub {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 500;
          color: var(--text-muted);
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          border: 1px solid var(--border-color);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .status-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          flex-shrink: 0;
        }
        .status-nominal {
          border-color: rgba(0, 229, 255, 0.3);
          color: var(--accent-primary);
        }
        .status-nominal .status-dot {
          background: var(--accent-primary);
          box-shadow: 0 0 6px var(--accent-primary);
        }
        .status-red {
          border-color: rgba(255, 24, 1, 0.4);
          color: var(--danger);
          animation: blink-red 1s infinite;
        }
        .status-red .status-dot {
          background: var(--danger);
          box-shadow: 0 0 8px var(--danger);
        }
        @keyframes blink-red {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .logout-btn {
          background: none;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          padding: 0.25rem 0.75rem;
          cursor: pointer;
          transition: color 0.1s, border-color 0.1s;
        }
        .logout-btn:hover {
          color: var(--text-primary);
          border-color: var(--text-primary);
        }

        @media (max-width: 768px) {
          .navbar-center { display: none; }
          .brand-sub { display: none; }
        }
      `}</style>
    </nav>
  );
}
