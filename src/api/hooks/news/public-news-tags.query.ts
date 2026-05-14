import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const usePublicNewsTags = (enabled = true) => {
  const { newsService } = useApi();

  return useQuery({
    queryKey: ['news', 'public', 'tags'],
    queryFn: async ({ signal }) => {
      return await newsService.getPublicTags({ abortSignal: signal });
    },
    enabled,
  });
};
