import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { BudgetWithCategory } from '../types/budgets.types';

export const getBudgets = async (): Promise<BudgetWithCategory[]> => {
  const response = await apiClient.get<BudgetWithCategory[]>('/budgets', {
    params: {
      select: '*, categories(id, name, type)',
    },
  });

  return response.data;
};

export const useGetBudgets = () => {
  return useQuery({
    queryKey: ['budgets'],
    queryFn: getBudgets,
  });
};
