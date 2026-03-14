'use client';

import { cn, formatCurrency } from '@/lib/utils';
import { useTheme } from '@/context/ThemeContext';

interface StatCardProps {
  title: string;
  amount: number;
  type?: 'neutral' | 'income' | 'expense';
  className?: string;
}

export default function StatCard({ title, amount, type = 'neutral', className }: StatCardProps) {
  const { mode } = useTheme();
  
  const rawAmount = formatCurrency(Math.abs(amount)).replace('Rp', '').trim();
  const sign = amount < 0 ? '- ' : '';
  const isExpense = type === 'expense';
  const isIncome = type === 'income';

  return (
    <div className={cn('stat-card', className)}>
      {/* Color accent top bar */}
      <div className={`accent-top ${isIncome ? 'bar-blue' : isExpense ? 'bar-red' : 'bar-gray'}`} />

      {/* Top label */}
      <div className="stat-label-bar">
        <span className="stat-label">{title}</span>
        <span className={`stat-indicator ${isIncome ? 'ind-blue' : isExpense ? 'ind-red' : 'ind-gray'}`} />
      </div>
      
      {/* Value */}
      <div className="stat-value-row">
        <span className="stat-prefix">IDR</span>
        <span className={cn(
          'stat-value',
          isIncome && 'val-blue',
          isExpense && 'val-red',
          mode === 'crisis' && isExpense && 'val-flash'
        )}>
          {sign}{rawAmount}
        </span>
      </div>

      <style jsx>{`
        .stat-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          padding: 1.5rem 1.75rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          position: relative;
          overflow: hidden;
          transition: border-color 0.15s;
        }
        .stat-card:hover {
          border-color: var(--border-highlight);
        }
        .accent-top {
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
        }
        .bar-blue { background: var(--accent-primary); }
        .bar-red { background: var(--danger); }
        .bar-gray { background: var(--text-muted); }

        .stat-label-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .stat-label {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .stat-indicator {
          width: 8px; height: 8px;
        }
        .ind-blue { background: var(--accent-primary); box-shadow: 0 0 8px rgba(0, 229, 255, 0.4); }
        .ind-red { background: var(--danger); box-shadow: 0 0 8px rgba(255, 24, 1, 0.4); }
        .ind-gray { background: var(--text-muted); }

        .stat-value-row {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
        }
        .stat-prefix {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
        }
        .stat-value {
          font-family: var(--font-mono);
          font-style: italic;
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-weight: 700;
          letter-spacing: 0.02em;
          line-height: 1;
          color: var(--text-primary);
          word-break: break-all;
        }
        .val-blue { color: var(--accent-primary); }
        .val-red { color: var(--danger); }
        .val-flash { animation: flash-val 0.8s infinite; }
        @keyframes flash-val {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
