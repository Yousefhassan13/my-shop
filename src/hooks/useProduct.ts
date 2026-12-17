import { useQuery, useQueryClient } from '@tanstack/react-query';
import { fetchProduct } from '../api/products.js';
import type { Product } from '../data/products.js';

export function useProduct(id: number) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: ['products', id],
    queryFn: () => fetchProduct(id),
    staleTime: 1000 * 60 * 5,
    retry: (failureCount, error) =>
      error.message !== 'Product not found' && failureCount < 3,
    placeholderData: () =>
      queryClient
        .getQueryData<Product[]>(['products'])
        ?.find((p) => p.id === id),
  });
}
