'use client';

import { useCallback, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/context/AuthContext';
import type { Transaction, TransactionInsert, TransactionUpdate } from '@/types/database';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const supabase = createClient();

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('user_id', user.id)
      .order('date', { ascending: false });

    if (!error && data) {
      setTransactions(data as Transaction[]);
    }
    setLoading(false);
  }, [user, supabase]);

  const addTransaction = useCallback(
    async (transaction: Omit<TransactionInsert, 'user_id'>) => {
      if (!user) return { error: 'Not authenticated' };
      const { error } = await supabase.from('transactions').insert({
        ...transaction,
        user_id: user.id,
      });
      if (!error) await fetchTransactions();
      return { error: error?.message ?? null };
    },
    [user, supabase, fetchTransactions]
  );

  const updateTransaction = useCallback(
    async (id: string, updates: TransactionUpdate) => {
      if (!user) return { error: 'Not authenticated' };
      const { error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', id)
        .eq('user_id', user.id);
      if (!error) await fetchTransactions();
      return { error: error?.message ?? null };
    },
    [user, supabase, fetchTransactions]
  );

  const deleteTransaction = useCallback(
    async (id: string) => {
      if (!user) return { error: 'Not authenticated' };
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id)
        .eq('user_id', user.id);
      if (!error) await fetchTransactions();
      return { error: error?.message ?? null };
    },
    [user, supabase, fetchTransactions]
  );

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel('transactions-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'transactions',
          filter: `user_id=eq.${user.id}`,
        },
        () => {
          fetchTransactions();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, supabase, fetchTransactions]);

  return {
    transactions,
    loading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refetch: fetchTransactions,
  };
}
