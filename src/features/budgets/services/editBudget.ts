import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Budget, CreateBudget } from '../types/budgets.types';

export const editBudget = async ({
  id,
  data,
}: {
  id: string;
  data: CreateBudget;
}): Promise<Budget> => {
  const response = await apiClient.patch<Budget[]>('/budgets', data, {
    params: {
      id: `eq.${id}`,
    },
  });

  return response.data[0];
};

export const useEditBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editBudget,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['budgets'],
      });
    },
  });
};
