import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { ManageNewsQueryParams } from '@/api/types/news.types';

export const useManageNews = (
  params: ManageNewsQueryParams = {},
  enabled = true,
) => {
  const { newsService } = useApi();

  return useQuery({
    queryKey: ['news', 'manage', params],
    queryFn: async ({ signal }) => {
      return await newsService.getManageList(params, { abortSignal: signal });
    },
    enabled,
  });
};
