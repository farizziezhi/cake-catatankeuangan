'use client';

import { useMemo } from 'react';
import type { Transaction, FinancialSummary } from '@/types/database';
import { CRISIS_THRESHOLD } from '@/types/database';

export function useFinancials(transactions: Transaction[]) {
  const summary: FinancialSummary = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const monthlyTransactions = transactions.filter((t) => {
      const d = new Date(t.date);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });

    const totalIncome = monthlyTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = monthlyTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const expensesByCategory: Record<string, number> = {};
    monthlyTransactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        expensesByCategory[t.category] =
          (expensesByCategory[t.category] || 0) + t.amount;
      });

    return {
      totalIncome,
      totalExpenses,
      netBalance: totalIncome - totalExpenses,
      expensesByCategory,
      isCrisisMode: totalExpenses > CRISIS_THRESHOLD,
    };
  }, [transactions]);

  const yearlyTotals = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const yearly = transactions.filter(
      (t) => new Date(t.date).getFullYear() === currentYear
    );

    const income = yearly
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const expenses = yearly
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  const cakePercentage = useMemo(() => {
    const ratio = summary.totalExpenses / CRISIS_THRESHOLD;
    return Math.min(ratio, 1);
  }, [summary.totalExpenses]);

  return { summary, yearlyTotals, cakePercentage };
}
