import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId } from '@/api/types/news.types';

export const useUpdateNewsCover = (id: NewsId) => {
  const queryClient = useQueryClient();
  const { newsService } = useApi();

  return useMutation({
    mutationFn: async (file: File) => {
      return await newsService.updateCover(id, file);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['news'] });
      await queryClient.refetchQueries({ queryKey: ['news', 'manage', id] });
    },
  });
};
