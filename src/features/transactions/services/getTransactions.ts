import type { Transaction } from './../types/transactions.types';
import apiClient from '../../../api/apiClient';
import { useQuery } from '@tanstack/react-query';

export const getTransactions = async (): Promise<Transaction[]> => {
  const response = await apiClient.get<Transaction[]>('/transactions');

  return response.data;
};

export const useGetTransactions = () => {
  return useQuery({
    queryKey: ['transactions'],
    queryFn: getTransactions,
  });
};
