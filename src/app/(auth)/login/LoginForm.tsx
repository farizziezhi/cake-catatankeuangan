'use client';

import { useState, type FormEvent } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error } = await signIn(email, password);
    if (error) {
      setError(error);
      setLoading(false);
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-panel">
        {/* Header */}
        <div className="auth-header">
          <h1 className="auth-title">CAKE<span className="title-dot">.</span></h1>
          <p className="auth-sub">PIT WALL ACCESS // AUTHENTICATION REQUIRED</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="error-strip">ERR: {error}</div>}

          <div className="field">
            <label className="field-label">DRIVER_ID</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="driver@team.com" 
              required 
              className="field-input"
            />
          </div>

          <div className="field">
            <label className="field-label">ACCESS_KEY</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              required 
              className="field-input"
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'AUTHENTICATING...' : 'ACCESS PIT WALL →'}
          </button>
        </form>

        {/* Footer */}
        <div className="auth-footer">
          <span className="footer-text">NO CREDENTIALS? </span>
          <Link href="/register" className="footer-link">[REGISTER NEW DRIVER]</Link>
        </div>
      </div>

      <style jsx>{`
        .auth-wrapper {
          display: flex;
          min-height: 100vh;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: var(--bg-primary);
        }
        .auth-panel {
          width: 100%;
          max-width: 420px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
        }

        .auth-header {
          padding: 2rem 2rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .auth-title {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          line-height: 1;
        }
        .title-dot { color: var(--accent-primary); }
        .auth-sub {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          margin-top: 0.5rem;
        }

        .auth-form {
          padding: 1.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .error-strip {
          background: rgba(255, 24, 1, 0.1);
          border-left: 3px solid var(--danger);
          padding: 0.6rem 0.75rem;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--danger);
          letter-spacing: 0.05em;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }
        .field-label {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }
        .field-input {
          background: var(--bg-primary);
          border: 1px solid var(--border-color);
          padding: 0.7rem 0.75rem;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-primary);
          outline: none;
          transition: border-color 0.1s;
        }
        .field-input:focus {
          border-color: var(--accent-primary);
        }
        .field-input::placeholder { color: var(--text-muted); }

        .submit-btn {
          margin-top: 0.5rem;
          padding: 0.75rem;
          background: var(--accent-primary);
          border: none;
          color: var(--bg-primary);
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: background 0.1s;
        }
        .submit-btn:hover:not(:disabled) {
          background: var(--accent-secondary);
        }
        .submit-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .auth-footer {
          padding: 1rem 2rem;
          border-top: 1px solid var(--border-color);
          text-align: center;
          font-family: var(--font-mono);
          font-size: 0.6rem;
          letter-spacing: 0.08em;
        }
        .footer-text { color: var(--text-muted); }
        .footer-link {
          color: var(--accent-primary);
          text-decoration: none;
          font-weight: 700;
        }
        .footer-link:hover { color: var(--accent-secondary); }
      `}</style>
    </div>
  );
}
