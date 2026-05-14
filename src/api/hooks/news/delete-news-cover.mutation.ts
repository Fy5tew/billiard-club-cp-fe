import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId } from '@/api/types/news.types';

export const useDeleteNewsCover = (id: NewsId) => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await newsService.deleteCover(id);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['news'] });
      await queryClient.refetchQueries({ queryKey: ['news', 'manage', id] });
    },
  });
};
