import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type {
  CreateTransaction,
  Transaction,
} from '../types/transactions.types';

export const addTransaction = async (
  data: CreateTransaction,
): Promise<Transaction> => {
  const response = await apiClient.post<Transaction[]>('/transactions', data);

  return response.data[0];
};

export const useAddTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['transactions'],
      });
    },
  });
};
