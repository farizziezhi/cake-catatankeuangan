'use client';

import { cn } from '@/lib/utils';
import { type ButtonHTMLAttributes, type ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  loading?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  loading,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <>
      <button
        className={cn('btn', `btn-${variant}`, `btn-${size}`, loading && 'btn-loading', className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <span className="btn-spinner" /> : children}
      </button>

      <style jsx>{`
        .btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
          font-family: var(--font-heading); font-weight: 600; border: none; cursor: pointer;
          transition: all var(--transition-fast); white-space: nowrap;
          border-radius: var(--border-radius-sm);
        }
        .btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-primary { background: var(--accent-gradient); color: white; }
        .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: var(--accent-glow); }
        .btn-secondary { background: var(--bg-secondary); color: var(--text-primary); border: 1px solid var(--border-color); }
        .btn-secondary:hover:not(:disabled) { background: var(--bg-card-hover); border-color: var(--accent-primary); }
        .btn-danger { background: rgba(248, 113, 113, 0.1); color: var(--danger); border: 1px solid rgba(248, 113, 113, 0.3); }
        .btn-danger:hover:not(:disabled) { background: rgba(248, 113, 113, 0.2); }
        .btn-ghost { background: transparent; color: var(--text-secondary); }
        .btn-ghost:hover:not(:disabled) { background: var(--bg-secondary); color: var(--text-primary); }
        .btn-sm { padding: 0.4rem 0.75rem; font-size: 0.8rem; }
        .btn-md { padding: 0.6rem 1.2rem; font-size: 0.9rem; }
        .btn-lg { padding: 0.85rem 1.5rem; font-size: 1rem; }
        .btn-spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3); border-top-color: white;
          border-radius: 50%; animation: spin 0.6s linear infinite;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </>
  );
}
