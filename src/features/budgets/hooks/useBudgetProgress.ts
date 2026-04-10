import { useMemo } from 'react';
import { useGetBudgets } from '../services/getBudgets';
import { useGetTransactions } from '../../transactions/services/getTransactions';
import type { BudgetProgress } from '../types/budgets.types';

export function useBudgetProgress() {
  const { data: budgets, isLoading: budgetsLoading } = useGetBudgets();
  const { data: transactions, isLoading: transactionsLoading } =
    useGetTransactions();

  const progress = useMemo(() => {
    if (!budgets || !transactions) return [];

    // Get current month's start and end
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Filter transactions to current month expenses only
    const monthlyExpenses = transactions.filter((t) => {
      const date = new Date(t.date);
      return t.type === 'expense' && date >= monthStart && date <= monthEnd;
    });

    // Calculate progress for each budget
    return budgets.map((budget): BudgetProgress => {
      // Sum transactions for this category
      const spent = monthlyExpenses
        .filter((t) => t.category_id === budget.category_id)
        .reduce((sum, t) => sum + t.amount, 0);

      const remaining = budget.amount - spent;
      const percentage = (spent / budget.amount) * 100;

      // Determine status
      let status: BudgetProgress['status'];
      if (percentage > 100) {
        status = 'over';
      } else if (percentage >= 75) {
        status = 'warning';
      } else {
        status = 'on_track';
      }

      return {
        budget,
        spent,
        remaining,
        percentage,
        status,
      };
    });
  }, [budgets, transactions]);

  return {
    data: progress,
    isLoading: budgetsLoading || transactionsLoading,
  };
}
