import { useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Category, CreateCategory } from '../types/categories.types';

export const editCategory = async ({
  id,
  data,
}: {
  id: string;
  data: CreateCategory;
}): Promise<Category> => {
  const response = await apiClient.patch<Category[]>('/categories', data, {
    params: {
      id: `eq.${id}`,
    },
  });

  return response.data[0];
};

export const useEditCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['categories'],
      });
    },
  });
};
