'use client';

import Navbar from '@/components/layout/Navbar';
import Sidebar from '@/components/layout/Sidebar';
import { type ReactNode } from 'react';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="layout-wrapper">
        <Sidebar />
        <main className="main-content">
          <div className="content-inner">
            {children}
          </div>
        </main>
      </div>

      <style jsx>{`
        .layout-wrapper {
          display: flex;
          min-height: 100vh;
          padding-top: 48px;
        }
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0;
          background: var(--bg-primary);
        }
        .content-inner {
          padding: 2rem 2.5rem 4rem;
          min-width: 0;
          width: 100%;
          max-width: 1600px;
        }
        @media (max-width: 1024px) {
          .content-inner { padding: 1.5rem 1.5rem 3rem; }
        }
        @media (max-width: 768px) {
          .layout-wrapper { flex-direction: column; padding-top: 48px; }
          .content-inner { padding: 1rem 1rem 3rem; }
        }
      `}</style>
    </>
  );
}
