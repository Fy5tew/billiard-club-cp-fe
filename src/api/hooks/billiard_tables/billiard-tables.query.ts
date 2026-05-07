import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTablesQueryParams } from '@/api/types/billiard-tables.types';

export const useBilliardTables = (params: BilliardTablesQueryParams = {}) => {
  const { billiardTablesService } = useApi();

  return useQuery({
    queryKey: ['tables', 'list', params],
    queryFn: async ({ signal }) => {
      return await billiardTablesService.getTables(params, {
        abortSignal: signal,
      });
    },
  });
};
