import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';

export const deleteBudget = async (id: string): Promise<void> => {
  await apiClient.delete('/budgets', {
    params: {
      id: `eq.${id}`,
    },
  });
};

export const useDeleteBudget = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBudget,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['budgets'],
      });
    },
  });
};
