import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Budget } from '../types/budgets.types';

export const getBudgetById = async (id: string): Promise<Budget> => {
  const response = await apiClient.get<Budget[]>('/budgets', {
    params: {
      id: `eq.${id}`,
      select: '*, categories(id, name, type)',
    },
  });

  return response.data[0];
};

export const useGetBudgetById = (id: string) => {
  return useQuery({
    queryKey: ['budgets', id],
    queryFn: () => getBudgetById(id),
    enabled: !!id,
  });
};
