'use client';

import { useState } from 'react';
import { useTransactions } from '@/hooks/useTransactions';
import { formatCurrency, formatDate } from '@/lib/utils';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, type TransactionInsert, type Category } from '@/types/database';

export default function TransactionsPage() {
  const { transactions, loading, addTransaction, deleteTransaction } = useTransactions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Form state
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food & Beverage');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');

  const activeCategories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isNaN(Number(amount))) return;

    setIsSubmitting(true);
    const newTx: Omit<TransactionInsert, 'user_id'> = {
      type,
      amount: Number(amount),
      category,
      date,
      notes: notes || null,
    };

    const { error } = await addTransaction(newTx);
    setIsSubmitting(false);

    if (!error) {
      setIsModalOpen(false);
      setAmount('');
      setNotes('');
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <span className="loading-text">LOADING TELEMETRY LOG...</span>
        <div className="loading-bar"><div className="loading-fill" /></div>
      </div>
    );
  }

  return (
    <div className="telemetry-log animate-fade-in">
      {/* Header */}
      <div className="log-header">
        <div className="log-header-left">
          <h1 className="log-title">TELEMETRY LOG</h1>
          <span className="log-count">{transactions.length} ENTRIES</span>
        </div>
        <button className="add-btn" onClick={() => setIsModalOpen(true)}>
          [+ NEW ENTRY]
        </button>
      </div>

      {/* Table */}
      <div className="log-table">
        {/* Column headers */}
        <div className="log-cols">
          <span className="col col-pos">POS</span>
          <span className="col col-date">DATE</span>
          <span className="col col-cat">CATEGORY</span>
          <span className="col col-notes">NOTES</span>
          <span className="col col-amount">AMOUNT</span>
          <span className="col col-action">ACT</span>
        </div>

        {/* Rows */}
        <div className="log-rows">
          {transactions.length === 0 ? (
            <div className="empty-state">NO TELEMETRY DATA RECORDED</div>
          ) : (
            transactions.map((t, i) => (
              <div key={t.id} className="log-row">
                <span className="cell cell-pos">{String(i + 1).padStart(2, '0')}</span>
                <span className="cell cell-date">{formatDate(t.date).toUpperCase()}</span>
                <span className="cell cell-cat">{t.category.toUpperCase()}</span>
                <span className="cell cell-notes">{t.notes || '—'}</span>
                <span className={`cell cell-amount ${t.type === 'income' ? 'val-blue' : 'val-red'}`}>
                  {t.type === 'income' ? '+' : '−'} {formatCurrency(t.amount)}
                </span>
                <span className="cell cell-action">
                  {deletingId === t.id ? (
                    <span className="confirm-group">
                      <button 
                        className="confirm-btn"
                        onClick={async () => {
                          await deleteTransaction(t.id);
                          setDeletingId(null);
                        }}
                      >
                        YES
                      </button>
                      <button 
                        className="cancel-btn"
                        onClick={() => setDeletingId(null)}
                      >
                        NO
                      </button>
                    </span>
                  ) : (
                    <button 
                      className="del-btn"
                      onClick={() => setDeletingId(t.id)}
                    >
                      DEL
                    </button>
                  )}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Entry Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false); }}>
          <div className="modal-panel">
            <div className="modal-header">
              <span className="modal-title">NEW TELEMETRY ENTRY</span>
              <button className="modal-close" onClick={() => setIsModalOpen(false)}>✕</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-form">
              {/* Type toggle */}
              <div className="type-toggle">
                <button 
                  type="button" 
                  className={`toggle-btn ${type === 'expense' ? 'active-red' : ''}`}
                  onClick={() => { setType('expense'); setCategory(EXPENSE_CATEGORIES[0]); }}
                >
                  OUTFLOW [−]
                </button>
                <button 
                  type="button" 
                  className={`toggle-btn ${type === 'income' ? 'active-blue' : ''}`}
                  onClick={() => { setType('income'); setCategory(INCOME_CATEGORIES[0]); }}
                >
                  INFLOW [+]
                </button>
              </div>

              <div className="field">
                <label className="field-label">AMOUNT_IDR</label>
                <input 
                  type="number" required min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  className="field-input"
                />
              </div>

              <div className="field">
                <label className="field-label">CATEGORY_TAG</label>
                <select 
                  className="field-input"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Category)}
                >
                  {activeCategories.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
                </select>
              </div>

              <div className="field">
                <label className="field-label">DATE_STAMP</label>
                <input 
                  type="date" required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="field-input"
                />
              </div>

              <div className="field">
                <label className="field-label">NOTES (OPTIONAL)</label>
                <input 
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Additional details..."
                  className="field-input"
                />
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'PROCESSING...' : 'COMMIT ENTRY →'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .loading-state {
          min-height: 50vh;
          display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1rem;
        }
        .loading-text {
          font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600;
          letter-spacing: 0.15em; color: var(--text-muted);
        }
        .loading-bar { width: 200px; height: 3px; background: var(--border-color); overflow: hidden; }
        .loading-fill {
          height: 100%; width: 40%; background: var(--accent-primary);
          animation: load-slide 1.5s infinite ease-in-out;
        }
        @keyframes load-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(350%); } }

        .telemetry-log {
          display: flex; flex-direction: column;
          background: var(--bg-card); border: 1px solid var(--border-color);
        }

        .log-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }
        .log-header-left { display: flex; align-items: baseline; gap: 1rem; }
        .log-title {
          font-family: var(--font-heading); font-size: 0.85rem; font-weight: 700;
          letter-spacing: 0.08em; color: var(--text-primary);
        }
        .log-count {
          font-family: var(--font-mono); font-size: 0.6rem; font-weight: 600;
          letter-spacing: 0.1em; color: var(--text-muted);
        }
        .add-btn {
          background: none; border: 1px solid var(--border-color);
          color: var(--accent-primary); font-family: var(--font-mono);
          font-size: 0.65rem; font-weight: 700; letter-spacing: 0.08em;
          padding: 0.4rem 0.75rem; cursor: pointer; transition: border-color 0.1s;
        }
        .add-btn:hover { border-color: var(--accent-primary); }

        .log-table { display: flex; flex-direction: column; }
        .log-cols {
          display: grid;
          grid-template-columns: 50px 1fr 1.5fr 2fr 1.5fr 60px;
          padding: 0.5rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
          background: rgba(255, 255, 255, 0.01);
        }
        .col {
          font-family: var(--font-mono); font-size: 0.55rem; font-weight: 700;
          letter-spacing: 0.12em; color: var(--text-muted);
        }
        .col-amount { text-align: right; }
        .col-action { text-align: center; }

        .log-rows { display: flex; flex-direction: column; }
        .empty-state {
          font-family: var(--font-mono); color: var(--text-muted);
          padding: 4rem 1.5rem; font-size: 0.7rem; letter-spacing: 0.15em; text-align: center;
        }
        .log-row {
          display: grid;
          grid-template-columns: 50px 1fr 1.5fr 2fr 1.5fr 60px;
          padding: 0.7rem 1.5rem;
          border-bottom: 1px solid rgba(38, 38, 38, 0.5);
          align-items: center;
          transition: background 0.1s;
        }
        .log-row:hover { background: rgba(255, 255, 255, 0.02); }

        .cell { font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600; }
        .cell-pos { color: var(--text-muted); font-weight: 700; }
        .cell-date { color: var(--text-secondary); font-size: 0.7rem; }
        .cell-cat {
          font-family: var(--font-heading); font-weight: 600;
          font-size: 0.8rem; letter-spacing: 0.04em; color: var(--text-primary);
        }
        .cell-notes { color: var(--text-muted); font-size: 0.7rem; }
        .cell-amount {
          text-align: right; font-weight: 700; font-style: italic; font-size: 0.8rem;
        }
        .val-blue { color: var(--accent-primary); }
        .val-red { color: var(--danger); }
        .cell-action { text-align: center; }
        .del-btn {
          background: none; border: 1px solid var(--border-color); color: var(--text-muted);
          font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700;
          letter-spacing: 0.08em; cursor: pointer; transition: color 0.15s, border-color 0.15s, background 0.15s;
          padding: 0.3rem 0.6rem; position: relative; z-index: 2;
        }
        .del-btn:hover { color: var(--danger); border-color: var(--danger); background: rgba(255, 24, 1, 0.1); }
        .confirm-group {
          display: flex; gap: 0.25rem; justify-content: center;
        }
        .confirm-btn {
          background: var(--danger); border: none; color: #fff;
          font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700;
          letter-spacing: 0.08em; cursor: pointer; padding: 0.3rem 0.5rem;
        }
        .confirm-btn:hover { background: #ff3333; }
        .cancel-btn {
          background: none; border: 1px solid var(--border-color); color: var(--text-muted);
          font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700;
          letter-spacing: 0.08em; cursor: pointer; padding: 0.3rem 0.5rem;
        }
        .cancel-btn:hover { color: var(--text-primary); border-color: var(--border-highlight); }

        /* Modal */
        .modal-overlay {
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(0, 0, 0, 0.85);
          display: flex; align-items: center; justify-content: center;
          padding: 2rem;
        }
        .modal-panel {
          width: 100%; max-width: 480px;
          background: var(--bg-card); border: 1px solid var(--border-color);
          animation: slide-up 0.15s ease-out;
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .modal-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.85rem 1.5rem; border-bottom: 1px solid var(--border-color);
        }
        .modal-title {
          font-family: var(--font-heading); font-size: 0.8rem; font-weight: 700;
          letter-spacing: 0.08em; color: var(--text-primary);
        }
        .modal-close {
          background: none; border: none; color: var(--text-muted);
          font-size: 1rem; cursor: pointer;
        }
        .modal-close:hover { color: var(--text-primary); }

        .modal-form {
          padding: 1.5rem; display: flex; flex-direction: column; gap: 1.25rem;
        }
        .type-toggle { display: flex; border: 1px solid var(--border-color); }
        .toggle-btn {
          flex: 1; padding: 0.6rem; background: transparent; border: none;
          color: var(--text-muted); cursor: pointer;
          font-family: var(--font-mono); font-size: 0.7rem; font-weight: 700;
          letter-spacing: 0.06em; transition: all 0.1s;
        }
        .active-red {
          background: var(--danger); color: white;
        }
        .active-blue {
          background: var(--accent-primary); color: var(--bg-primary);
        }

        .field { display: flex; flex-direction: column; gap: 0.3rem; }
        .field-label {
          font-family: var(--font-mono); font-size: 0.6rem; font-weight: 700;
          letter-spacing: 0.12em; color: var(--text-muted);
        }
        .field-input {
          background: var(--bg-primary); border: 1px solid var(--border-color);
          padding: 0.6rem 0.75rem; font-family: var(--font-mono);
          font-size: 0.8rem; color: var(--text-primary); outline: none;
        }
        .field-input:focus { border-color: var(--accent-primary); }

        .submit-btn {
          margin-top: 0.5rem; padding: 0.7rem;
          background: var(--accent-primary); border: none; color: var(--bg-primary);
          font-family: var(--font-mono); font-weight: 700; font-size: 0.7rem;
          letter-spacing: 0.08em; cursor: pointer;
        }
        .submit-btn:hover:not(:disabled) { background: var(--accent-secondary); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }

        @media (max-width: 768px) {
          .log-cols, .log-row { grid-template-columns: 40px 1fr 1fr 60px; }
          .col-notes, .cell-notes, .col-date, .cell-date { display: none; }
        }
      `}</style>
    </div>
  );
}
