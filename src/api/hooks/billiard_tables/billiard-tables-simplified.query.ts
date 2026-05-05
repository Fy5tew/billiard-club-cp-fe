import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useBilliardTablesSimplified = () => {
  const { billiardTablesService } = useApi();

  return useQuery({
    queryKey: ['tables-simplified'],
    queryFn: async ({ signal }) => {
      return await billiardTablesService.getTablesSimplified({
        abortSignal: signal,
      });
    },
  });
};
