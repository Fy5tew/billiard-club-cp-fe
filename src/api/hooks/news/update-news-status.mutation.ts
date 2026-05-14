import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId, UpdateNewsStatusDto } from '@/api/types/news.types';

export const useUpdateNewsStatus = () => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: UpdateNewsStatusDto & { id: NewsId }) => {
      return await newsService.updateStatus(id, { status });
    },
    onSuccess: async (_, { id }) => {
      await queryClient.refetchQueries({ queryKey: ['news'] });
      await queryClient.refetchQueries({ queryKey: ['news', 'manage', id] });
      await queryClient.refetchQueries({ queryKey: ['news', 'public', id] });
    },
  });
};
