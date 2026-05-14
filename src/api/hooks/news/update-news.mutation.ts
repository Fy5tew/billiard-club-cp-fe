import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId, UpdateNewsDto } from '@/api/types/news.types';

export const useUpdateNews = (id: NewsId) => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateNewsDto) => {
      return await newsService.update(id, data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['news'] });
      await queryClient.refetchQueries({ queryKey: ['news', 'manage', id] });
    },
  });
};
