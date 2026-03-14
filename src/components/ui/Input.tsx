'use client';

import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, className, ...props }, ref) => {
    return (
      <>
        <div className="input-wrapper">
          {label && (
            <label htmlFor={id} className="input-label">
              {label}
            </label>
          )}
          <input
            id={id}
            ref={ref}
            className={`input-field ${error ? 'input-error' : ''} ${className || ''}`}
            {...props}
          />
          {error && <span className="input-error-text">{error}</span>}
        </div>

        <style jsx>{`
          .input-wrapper { display: flex; flex-direction: column; gap: 0.5rem; }
          .input-label { font-size: 0.85rem; font-weight: 500; color: var(--text-secondary); }
          .input-field {
            padding: 0.7rem 1rem; background: var(--bg-secondary);
            border: 1.5px solid var(--border-color); border-radius: var(--border-radius-sm);
            font-family: var(--font-body); font-size: 0.9rem; color: var(--text-primary);
            outline: none; transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
            width: 100%;
          }
          .input-field::placeholder { color: var(--text-muted); }
          .input-field:focus {
            border-color: var(--accent-primary);
            box-shadow: 0 0 0 3px rgba(124, 109, 240, 0.15);
          }
          .input-error {
            border-color: var(--danger) !important;
            box-shadow: 0 0 0 3px rgba(248, 113, 113, 0.15) !important;
          }
          .input-error-text { font-size: 0.8rem; color: var(--danger); }
        `}</style>
      </>
    );
  }
);

Input.displayName = 'Input';
export default Input;
