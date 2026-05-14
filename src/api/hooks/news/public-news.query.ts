import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { PublicNewsQueryParams } from '@/api/types/news.types';

export const usePublicNews = (
  params: PublicNewsQueryParams = {},
  enabled = true,
) => {
  const { newsService } = useApi();

  return useQuery({
    queryKey: ['news', 'public', params],
    queryFn: async ({ signal }) => {
      return await newsService.getPublicList(params, { abortSignal: signal });
    },
    enabled,
  });
};
