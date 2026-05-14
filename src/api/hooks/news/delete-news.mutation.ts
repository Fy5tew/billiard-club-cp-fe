import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId } from '@/api/types/news.types';

export const useDeleteNews = () => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async (id: NewsId) => {
      return await newsService.delete(id);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['news', 'public'],
        refetchType: 'inactive',
      });
      await queryClient.invalidateQueries({
        queryKey: ['news', 'manage'],
        refetchType: 'inactive',
      });
    },
  });
};
