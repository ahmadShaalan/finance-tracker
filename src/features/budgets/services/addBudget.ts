import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Budget, CreateBudget } from '../types/budgets.types';

export const addBudget = async (data: CreateBudget): Promise<Budget> => {
  const response = await apiClient.post<Budget[]>('/budgets', data);

  return response.data[0];
};

export const useAddBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addBudget,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['budgets'],
      });
    },
  });
};
