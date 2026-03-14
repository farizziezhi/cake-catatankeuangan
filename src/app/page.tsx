'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';

export default function HomePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (containerRef.current) {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo('.hero-line', 
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15 }
      )
      .fromTo('.hero-detail',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
        '-=0.6'
      )
      .fromTo('.feature-card',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
        '-=0.4'
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="landing">
      {/* Top bar */}
      <header className="landing-nav">
        <div className="nav-brand">
          <span className="nav-logo">CAKE<span className="nav-dot">.</span></span>
          <span className="nav-edition">RACE ENGINEERED EDITION</span>
        </div>
        <div className="nav-actions">
          <Link href="/login" className="nav-link">ACCESS PIT WALL</Link>
          <Link href="/register" className="nav-cta">REGISTER</Link>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-grid-bg" />
        
        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-eyebrow hero-line">01 — FINANCIAL TELEMETRY SYSTEM</p>
            <h1 className="hero-title">
              <span className="hero-line">YOUR</span>
              <span className="hero-line">MONEY.</span>
              <span className="hero-line title-accent">RACE</span>
              <span className="hero-line title-accent">ENGINEERED<span className="cursor-blink">_</span></span>
            </h1>
            <p className="hero-sub hero-detail">
              Track spending like lap times. Monitor income like fuel levels. 
              Get pit wall alerts before you overspend. Finance management 
              engineered for precision.
            </p>
            <div className="hero-ctas hero-detail">
              <Link href="/register" className="cta-primary">START YOUR ENGINE →</Link>
              <Link href="/login" className="cta-secondary">[EXISTING DRIVER? LOGIN]</Link>
            </div>
          </div>

          <div className="hero-right hero-detail">
            <div className="hero-gauge">
              {/* Mini tachometer preview */}
              <svg viewBox="0 0 200 200" className="gauge-svg">
                <path
                  d="M 25 160 A 85 85 0 1 1 175 160"
                  fill="none"
                  stroke="#262626"
                  strokeWidth="8"
                />
                <path
                  d="M 25 160 A 85 85 0 1 1 175 160"
                  fill="none"
                  stroke="#00E5FF"
                  strokeWidth="8"
                  strokeDasharray="200 400"
                  className="gauge-arc"
                />
                <text x="100" y="120" textAnchor="middle" className="gauge-percent">42%</text>
                <text x="100" y="145" textAnchor="middle" className="gauge-label">BUDGET USAGE</text>
              </svg>
              <div className="gauge-data">
                <div className="data-row">
                  <span className="data-key">INCOME</span>
                  <span className="data-val data-blue">+ Rp 5,200,000</span>
                </div>
                <div className="data-row">
                  <span className="data-key">EXPENSES</span>
                  <span className="data-val data-red">− Rp 1,260,000</span>
                </div>
                <div className="data-row">
                  <span className="data-key">BALANCE</span>
                  <span className="data-val">Rp 3,940,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="features">
        <div className="features-header">
          <div className="feat-line" />
          <span className="feat-title">SYSTEM CAPABILITIES</span>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <span className="feat-num">01</span>
            <h3 className="feat-name">EXPENDITURE ENGINE</h3>
            <p className="feat-desc">Real-time tachometer gauge tracking your spending against a configurable budget ceiling. Visual Track Limit at your threshold.</p>
          </div>
          <div className="feature-card">
            <span className="feat-num">02</span>
            <h3 className="feat-name">LIVE TIMING</h3>
            <p className="feat-desc">Every transaction logged as a timing sheet entry. Monospaced, color-coded, instantly searchable — like an F1 race feed.</p>
          </div>
          <div className="feature-card">
            <span className="feat-num">03</span>
            <h3 className="feat-name">PIT WALL RADIO</h3>
            <p className="feat-desc">AI-powered race engineer that roasts your spending habits. Aggressive alerts when you exceed financial track limits.</p>
          </div>
          <div className="feature-card">
            <span className="feat-num">04</span>
            <h3 className="feat-name">RED FLAG MODE</h3>
            <p className="feat-desc">Catastrophic visual takeover when budget is exceeded. Pulsing red alerts, forced pit wall radio, and crisis indicators.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <span className="footer-brand">CAKE. RACE ENGINEERED EDITION</span>
        <span className="footer-copy">BUILT WITH ENGINEERING PRECISION</span>
      </footer>

      <style jsx>{`
        .landing {
          background: #101010;
          color: #ffffff;
          min-height: 100vh;
        }

        /* Nav */
        .landing-nav {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 3rem;
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
          background: rgba(16, 16, 16, 0.9);
          backdrop-filter: blur(12px);
          z-index: 100;
        }
        .nav-brand {
          display: flex;
          align-items: baseline;
          gap: 1rem;
        }
        .nav-logo {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }
        .nav-dot { color: var(--accent-primary); }
        .nav-edition {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--text-muted);
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .nav-link {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-secondary);
          text-decoration: none;
          transition: color 0.15s;
        }
        .nav-link:hover { color: var(--text-primary); }
        .nav-cta {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--bg-primary);
          background: var(--accent-primary);
          padding: 0.5rem 1.25rem;
          text-decoration: none;
          transition: background 0.15s;
        }
        .nav-cta:hover { background: var(--accent-secondary); }

        /* Hero */
        .hero {
          padding: 6rem 3rem 5rem;
          position: relative;
          overflow: hidden;
        }
        .hero-grid-bg {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 229, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 229, 255, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
          pointer-events: none;
        }
        .hero-content {
          display: flex;
          gap: 4rem;
          align-items: flex-start;
          position: relative;
          z-index: 1;
          max-width: 1400px;
          margin: 0 auto;
        }
        .hero-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .hero-eyebrow {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: var(--accent-primary);
        }
        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(3.5rem, 7vw, 6rem);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.02em;
          display: flex;
          flex-direction: column;
        }
        .title-accent {
          color: var(--accent-primary);
        }
        .cursor-blink {
          animation: blink-cursor 1s step-end infinite;
        }
        @keyframes blink-cursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .hero-sub {
          font-family: var(--font-body);
          font-size: 1rem;
          line-height: 1.7;
          color: var(--text-secondary);
          max-width: 480px;
        }
        .hero-ctas {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding-top: 1rem;
        }
        .cta-primary {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--bg-primary);
          background: var(--accent-primary);
          padding: 0.85rem 2rem;
          text-decoration: none;
          transition: background 0.15s, transform 0.15s;
        }
        .cta-primary:hover { background: var(--accent-secondary); transform: translateY(-1px); }
        .cta-secondary {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          text-decoration: none;
          transition: color 0.15s;
        }
        .cta-secondary:hover { color: var(--text-primary); }

        /* Hero right - gauge preview */
        .hero-right {
          flex: 0 0 380px;
          display: flex;
          flex-direction: column;
        }
        .hero-gauge {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
        }
        .gauge-svg {
          width: 100%;
          height: auto;
          padding: 2rem 2rem 0;
        }
        .gauge-arc {
          animation: draw-arc 2s ease-out 0.5s forwards;
          stroke-dashoffset: 200;
        }
        @keyframes draw-arc {
          from { stroke-dashoffset: 200; }
          to { stroke-dashoffset: 0; }
        }
        .gauge-percent {
          font-family: var(--font-mono);
          font-size: 2.5rem;
          font-weight: 800;
          font-style: italic;
          fill: var(--text-primary);
        }
        .gauge-label {
          font-family: var(--font-mono);
          font-size: 0.5rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          fill: var(--text-muted);
        }
        .gauge-data {
          display: flex;
          flex-direction: column;
          border-top: 1px solid var(--border-color);
        }
        .data-row {
          display: flex;
          justify-content: space-between;
          padding: 0.7rem 1.5rem;
          border-bottom: 1px solid rgba(38, 38, 38, 0.5);
        }
        .data-row:last-child { border-bottom: none; }
        .data-key {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }
        .data-val {
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 700;
          font-style: italic;
          color: var(--text-primary);
        }
        .data-blue { color: var(--accent-primary); }
        .data-red { color: var(--danger); }

        /* Features */
        .features {
          padding: 4rem 3rem 5rem;
          border-top: 1px solid var(--border-color);
        }
        .features-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .feat-line {
          width: 40px;
          height: 3px;
          background: var(--accent-primary);
        }
        .feat-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        .feature-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: border-color 0.15s, transform 0.15s;
        }
        .feature-card:hover {
          border-color: var(--accent-primary);
          transform: translateY(-2px);
        }
        .feat-num {
          font-family: var(--font-mono);
          font-size: 2rem;
          font-weight: 800;
          font-style: italic;
          color: var(--accent-primary);
          line-height: 1;
        }
        .feat-name {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-primary);
        }
        .feat-desc {
          font-family: var(--font-body);
          font-size: 0.8rem;
          line-height: 1.6;
          color: var(--text-secondary);
        }

        /* Footer */
        .landing-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem 3rem;
          border-top: 1px solid var(--border-color);
        }
        .footer-brand {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }
        .footer-copy {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }

        @media (max-width: 1024px) {
          .hero-content { flex-direction: column; gap: 3rem; }
          .hero-right { flex: none; width: 100%; max-width: 400px; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .landing-nav { padding: 1rem 1.5rem; }
          .hero { padding: 4rem 1.5rem 3rem; }
          .features { padding: 3rem 1.5rem 4rem; }
          .landing-footer { padding: 1.5rem; }
        }
        @media (max-width: 640px) {
          .features-grid { grid-template-columns: 1fr; }
          .nav-edition { display: none; }
          .hero-right { display: none; }
          .landing-footer { flex-direction: column; gap: 0.5rem; text-align: center; }
        }
      `}</style>
    </div>
  );
}
