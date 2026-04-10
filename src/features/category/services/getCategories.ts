import { useQuery } from '@tanstack/react-query';
import apiClient from '../../../api/apiClient';
import type { Category } from '../types/categories.types';

export const getCategories = async (): Promise<Category[]> => {
  const response = await apiClient.get<Category[]>('/categories');

  return response.data;
};

export const useGetCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });
};
