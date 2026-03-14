'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  glow?: boolean;
}

export default function Card({ children, className, hoverable = false, glow = false }: CardProps) {
  return (
    <>
      <div className={cn('card', hoverable && 'card-hoverable', glow && 'card-glow', className)}>
        {children}
      </div>

      <style jsx>{`
        .card {
          background: var(--bg-card); border: 1px solid var(--border-color);
          border-radius: var(--border-radius); padding: 1.5rem;
          transition: all var(--transition-normal); box-shadow: var(--shadow-sm);
        }
        .card-hoverable:hover {
          transform: translateY(-2px); box-shadow: var(--shadow-lg);
          border-color: var(--accent-primary);
        }
        .card-glow { box-shadow: var(--accent-glow); }
      `}</style>
    </>
  );
}
