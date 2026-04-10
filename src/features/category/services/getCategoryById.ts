import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Category } from '../types/categories.types';

export const getCategoryById = async (id: string): Promise<Category> => {
  const response = await apiClient.get<Category[]>('/categories', {
    params: {
      id: `eq.${id}`,
    },
  });

  return response.data[0];
};

export const useGetCategoryById = (id: string) => {
  return useQuery({
    queryKey: ['category', id],
    queryFn: () => getCategoryById(id),
    enabled: !!id,
  });
};
