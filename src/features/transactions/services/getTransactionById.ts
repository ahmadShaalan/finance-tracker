import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Transaction } from '../types/transactions.types';

export const getTransactionById = async (id: string): Promise<Transaction> => {
  const response = await apiClient.get<Transaction[]>('/transactions', {
    params: {
      id: `eq.${id}`,
    },
  });

  return response.data[0];
};

export const useGetTransactionById = (id: string) => {
  return useQuery({
    queryKey: ['transaction', id],
    queryFn: () => getTransactionById(id),
    enabled: !!id,
  });
};
