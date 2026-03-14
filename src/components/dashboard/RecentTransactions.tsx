'use client';

import { type Transaction } from '@/types/database';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import Link from 'next/link';

interface RecentTransactionsProps {
  transactions: Transaction[];
  limit?: number;
}

export default function RecentTransactions({ transactions, limit = 5 }: RecentTransactionsProps) {
  const recent = transactions.slice(0, limit);

  return (
    <div className="live-timing-container">
      {/* Header bar */}
      <div className="timing-header">
        <div className="timing-header-left">
          <span className="timing-dot" />
          <h3 className="timing-title">LIVE TIMING: LATEST TRANSACTIONS</h3>
        </div>
        <Link href="/transactions" className="timing-link">[VIEW ALL →]</Link>
      </div>

      {/* Column labels */}
      <div className="col-labels">
        <span className="col-label col-pos">POS</span>
        <span className="col-label col-time">TIME</span>
        <span className="col-label col-driver">CATEGORY</span>
        <span className="col-label col-gap">AMOUNT</span>
      </div>

      {/* Rows */}
      <div className="timing-rows">
        {recent.length === 0 ? (
          <div className="empty-state">NO TIMING DATA AVAILABLE</div>
        ) : (
          recent.map((trx, index) => (
            <div key={trx.id} className={`timing-row ${trx.type}`}>
              <span className="cell cell-pos">{String(index + 1).padStart(2, '0')}</span>
              <span className="cell cell-time">{formatDateShort(trx.date).toUpperCase()}</span>
              <span className="cell cell-driver">{trx.category.toUpperCase()}</span>
              <span className={`cell cell-gap ${trx.type === 'income' ? 'gap-plus' : 'gap-minus'}`}>
                {trx.type === 'income' ? '+' : '−'} {formatCurrency(trx.amount)}
              </span>
            </div>
          ))
        )}
      </div>

      <style jsx>{`
        .live-timing-container {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
        }

        .timing-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          border-bottom: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.02);
        }
        .timing-header-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .timing-dot {
          width: 6px; height: 6px;
          background: var(--accent-primary);
          box-shadow: 0 0 6px var(--accent-primary);
          border-radius: 50%;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        .timing-title {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }
        .timing-link {
          font-family: var(--font-mono);
          font-size: 0.6rem;
          font-weight: 600;
          color: var(--text-muted);
          letter-spacing: 0.08em;
          text-decoration: none;
          transition: color 0.1s;
        }
        .timing-link:hover { color: var(--accent-primary); }

        .col-labels {
          display: grid;
          grid-template-columns: 50px 1fr 2fr 1.5fr;
          padding: 0.4rem 1rem;
          border-bottom: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
        }
        .col-label {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }
        .col-gap { text-align: right; }

        .timing-rows {
          display: flex;
          flex-direction: column;
        }
        .empty-state {
          font-family: var(--font-mono);
          color: var(--text-muted);
          padding: 3rem 1rem;
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          text-align: center;
        }
        .timing-row {
          display: grid;
          grid-template-columns: 50px 1fr 2fr 1.5fr;
          padding: 0.6rem 1rem;
          border-bottom: 1px solid rgba(38, 38, 38, 0.5);
          transition: background 0.1s;
        }
        .timing-row:last-child { border-bottom: none; }
        .timing-row:hover {
          background: rgba(255, 255, 255, 0.02);
        }

        .cell {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
        }
        .cell-pos {
          color: var(--text-muted);
          font-weight: 700;
        }
        .cell-time {
          color: var(--text-secondary);
          font-size: 0.7rem;
        }
        .cell-driver {
          color: var(--text-primary);
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.04em;
        }
        .cell-gap {
          justify-content: flex-end;
          font-weight: 700;
          font-style: italic;
          font-size: 0.8rem;
        }
        .gap-plus { color: var(--accent-primary); }
        .gap-minus { color: var(--danger); }

        @media (max-width: 640px) {
          .col-labels { grid-template-columns: 40px 1fr 1fr; }
          .col-label.col-time { display: none; }
          .timing-row { grid-template-columns: 40px 1fr 1fr; }
          .cell-time { display: none; }
        }
      `}</style>
    </div>
  );
}
