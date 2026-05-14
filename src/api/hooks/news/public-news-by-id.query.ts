import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { NewsId } from '@/api/types/news.types';

export const usePublicNewsById = (id: NewsId, enabled = true) => {
  const { newsService } = useApi();

  return useQuery({
    queryKey: ['news', 'public', id],
    queryFn: async ({ signal }) => {
      return await newsService.getPublicById(id, { abortSignal: signal });
    },
    enabled: Boolean(id) && enabled,
  });
};
