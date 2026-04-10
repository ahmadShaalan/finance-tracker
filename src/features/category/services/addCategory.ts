import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Category, CreateCategory } from '../types/categories.types';

export const addCategory = async (data: CreateCategory): Promise<Category> => {
  const response = await apiClient.post<Category[]>('/categories', data);

  return response.data[0];
};

export const useAddCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['categories'],
      });
    },
  });
};
