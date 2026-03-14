'use client';

import { type ReactNode, useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function Modal({ isOpen, onClose, children, title, size = 'md' }: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) { document.body.style.overflow = 'hidden'; }
    else { document.body.style.overflow = ''; }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" ref={overlayRef}
        onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}>
        <div className={`modal-content modal-${size}`}>
          {title && (
            <div className="modal-header">
              <h3 className="modal-title">{title}</h3>
              <button className="modal-close" onClick={onClose}>✕</button>
            </div>
          )}
          <div className="modal-body">{children}</div>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(0, 0, 0, 0.85);
          display: flex; align-items: center; justify-content: center;
          padding: 2rem;
        }
        .modal-content {
          background: var(--bg-card); border: 1px solid var(--border-color);
          width: 100%; max-height: 90vh; overflow-y: auto;
          animation: slide-up 0.15s ease-out;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .modal-sm { max-width: 380px; }
        .modal-md { max-width: 500px; }
        .modal-lg { max-width: 680px; }
        .modal-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.85rem 1.5rem; border-bottom: 1px solid var(--border-color);
        }
        .modal-title {
          font-family: var(--font-heading); font-size: 0.8rem; font-weight: 700;
          letter-spacing: 0.08em;
        }
        .modal-close {
          background: none; border: none; color: var(--text-muted);
          cursor: pointer; font-size: 1rem; padding: 0.25rem;
        }
        .modal-close:hover { color: var(--text-primary); }
        .modal-body { padding: 1.5rem; }
      `}</style>
    </>
  );
}
