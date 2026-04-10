import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type {
  CreateTransaction,
  Transaction,
} from '../types/transactions.types';

export const editTransaction = async ({
  id,
  transaction,
}: {
  id: string;
  transaction: CreateTransaction;
}): Promise<Transaction> => {
  const response = await apiClient.patch<Transaction[]>(
    '/transactions',
    transaction,
    {
      params: {
        id: `eq.${id}`,
      },
    },
  );

  return response.data[0];
};

export const useEditTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editTransaction,

    onSuccess: (_, variables) => {
      // تحديث الليستة
      queryClient.invalidateQueries({
        queryKey: ['transactions'],
      });

      // تحديث الترانزاكشن الفردي
      queryClient.invalidateQueries({
        queryKey: ['transaction', variables.id],
      });
    },
  });
};
