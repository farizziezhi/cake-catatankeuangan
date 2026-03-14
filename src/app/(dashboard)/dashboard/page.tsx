'use client';

import { useTransactions } from '@/hooks/useTransactions';
import { useFinancials } from '@/hooks/useFinancials';
import { useCrisisMode } from '@/hooks/useCrisisMode';
import StatCard from '@/components/dashboard/StatCard';
import CakeVisualizer from '@/components/dashboard/CakeVisualizer';
import RecentTransactions from '@/components/dashboard/RecentTransactions';
import ChatBot from '@/components/chat/ChatBot';
import RoastPopup from '@/components/chat/RoastPopup';
import { useState, useEffect } from 'react';

export default function DashboardPage() {
  const { transactions, loading } = useTransactions();
  const { summary } = useFinancials(transactions);
  const { justEnteredCrisis } = useCrisisMode(summary.isCrisisMode);
  const [showRoast, setShowRoast] = useState(false);

  useEffect(() => {
    if (justEnteredCrisis && summary.isCrisisMode) {
      setShowRoast(true);
    }
  }, [justEnteredCrisis, summary.isCrisisMode]);

  if (loading) {
    return (
      <div className="loading-state">
        <span className="loading-text">LOADING TELEMETRY DATA...</span>
        <div className="loading-bar">
          <div className="loading-fill" />
        </div>
      </div>
    );
  }

  return (
    <div className="pit-wall animate-fade-in">
      
      {/* Section header */}
      <div className="section-header">
        <div className="section-line" />
        <h2 className="section-title">FINANCIAL OVERVIEW</h2>
        <span className="section-tag">CURRENT PERIOD</span>
      </div>

      {/* Row 1: Stat cards */}
      <div className="stats-row">
        <StatCard 
          title="FUEL_LEVEL // INCOME" 
          amount={summary.totalIncome} 
          type="income" 
        />
        <StatCard 
          title="TIRE_WEAR // EXPENSES" 
          amount={summary.totalExpenses} 
          type="expense" 
        />
        <StatCard 
          title="RESERVE // BALANCE" 
          amount={summary.netBalance} 
          type={summary.netBalance < 0 ? 'expense' : 'income'} 
        />
      </div>

      {/* Section header 2 */}
      <div className="section-header">
        <div className="section-line" />
        <h2 className="section-title">ENGINE TELEMETRY</h2>
        <span className="section-tag">LIVE DATA</span>
      </div>

      {/* Row 2: Main gauge + Live Timing */}
      <div className="main-row">
        <CakeVisualizer expenses={summary.totalExpenses} isCrisisMode={summary.isCrisisMode} />
        <RecentTransactions transactions={transactions} />
      </div>

      <ChatBot expenses={summary.totalExpenses} />
      <RoastPopup 
        show={showRoast} 
        onClose={() => setShowRoast(false)} 
        expenses={summary.totalExpenses} 
      />

      <style jsx>{`
        .loading-state {
          min-height: 50vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }
        .loading-text {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--text-muted);
        }
        .loading-bar {
          width: 200px;
          height: 3px;
          background: var(--border-color);
          overflow: hidden;
        }
        .loading-fill {
          height: 100%;
          width: 40%;
          background: var(--accent-primary);
          animation: load-slide 1.5s infinite ease-in-out;
        }
        @keyframes load-slide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }

        .pit-wall {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding-top: 0.5rem;
        }
        .section-line {
          width: 32px;
          height: 3px;
          background: var(--accent-primary);
          flex-shrink: 0;
        }
        .section-title {
          font-family: var(--font-heading);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }
        .section-tag {
          font-family: var(--font-mono);
          font-size: 0.55rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          margin-left: auto;
        }

        .stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          min-width: 0;
        }
        .main-row {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 1rem;
          min-width: 0;
        }
        @media (max-width: 1200px) {
          .stats-row { grid-template-columns: 1fr; gap: 0.75rem; }
          .main-row { grid-template-columns: 1fr; gap: 0.75rem; }
        }
      `}</style>
    </div>
  );
}
