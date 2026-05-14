import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useManageNewsTags = (enabled = true) => {
  const { newsService } = useApi();

  return useQuery({
    queryKey: ['news', 'manage', 'tags'],
    queryFn: async ({ signal }) => {
      return await newsService.getManageTags({ abortSignal: signal });
    },
    enabled,
  });
};
