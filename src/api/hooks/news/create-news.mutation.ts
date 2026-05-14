import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { CreateNewsDto } from '@/api/types/news.types';

export const useCreateNews = () => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async (data: CreateNewsDto) => {
      return await newsService.create(data);
    },
    onSuccess: async (news) => {
      await queryClient.refetchQueries({ queryKey: ['news'] });
      await queryClient.refetchQueries({
        queryKey: ['news', 'manage', news.id],
      });
    },
  });
};
