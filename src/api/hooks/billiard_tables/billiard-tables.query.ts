import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useBilliardTables = () => {
  const { billiardTablesService } = useApi();

  return useQuery({
    queryKey: ['tables'],
    queryFn: async ({ signal }) => {
      return await billiardTablesService.getTables({ abortSignal: signal });
    },
  });
};
