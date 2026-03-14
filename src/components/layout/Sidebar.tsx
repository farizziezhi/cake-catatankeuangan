'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { label: 'PIT WALL', href: '/dashboard', icon: '▦' },
  { label: 'TELEMETRY LOG', href: '/transactions', icon: '▤' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar-container">
      <div className="sidebar-inner">
        {/* Driver Tag */}
        <div className="driver-tag">
          <div className="driver-number">P1</div>
          <div className="driver-info">
            <span className="driver-name">RACE ENGINEER</span>
            <span className="driver-team">CAKE MOTORSPORT</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="nav-links">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`nav-link ${isActive ? 'active' : ''}`}>
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
                {isActive && <span className="active-bar" />}
              </Link>
            );
          })}
        </nav>

        {/* Timing info footer */}
        <div className="sidebar-footer">
          <div className="footer-line">SESSION: LIVE</div>
          <div className="footer-line">LAP: CURRENT MONTH</div>
        </div>
      </div>

      <style jsx>{`
        .sidebar-container {
          width: 240px;
          height: calc(100vh - 48px);
          position: sticky;
          top: 48px;
          border-right: 1px solid var(--border-color);
          background: var(--bg-secondary);
          display: flex;
          flex-direction: column;
        }
        .sidebar-inner {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 1.5rem 1.25rem;
          gap: 1.75rem;
        }

        .driver-tag {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid var(--border-color);
        }
        .driver-number {
          width: 40px; height: 40px;
          background: var(--accent-primary);
          color: var(--bg-primary);
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1rem;
        }
        .driver-info {
          display: flex; flex-direction: column;
        }
        .driver-name {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.85rem;
          color: var(--text-primary);
          letter-spacing: 0.05em;
        }
        .driver-team {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 500;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }

        .nav-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          text-decoration: none;
          color: var(--text-secondary);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 0.06em;
          position: relative;
          border: 1px solid transparent;
          transition: color 0.1s, background 0.1s;
        }
        .nav-link:hover {
          color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
          border-color: var(--border-color);
        }
        .nav-link.active {
          color: var(--bg-primary);
          background: var(--accent-primary);
          border-color: var(--accent-primary);
        }
        .nav-icon {
          font-size: 1.1rem;
          width: 1.5rem;
          text-align: center;
          flex-shrink: 0;
        }
        .active-bar {
          position: absolute;
          right: -1px; top: 0; bottom: 0;
          width: 3px;
          background: var(--text-primary);
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .footer-line {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 500;
          color: var(--text-muted);
          letter-spacing: 0.1em;
        }

        @media (max-width: 768px) {
          .sidebar-container {
            width: 100%;
            height: auto;
            position: relative;
            top: 0;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
          }
          .sidebar-inner {
            padding: 0.75rem 1rem;
            gap: 0;
            flex-direction: row;
            align-items: center;
          }
          .driver-tag { display: none; }
          .sidebar-footer { display: none; }
          .nav-links {
            flex-direction: row;
            gap: 0;
            width: 100%;
            justify-content: center;
          }
          .nav-link { padding: 0.5rem 1rem; }
          .active-bar { display: none; }
        }
      `}</style>
    </aside>
  );
}
