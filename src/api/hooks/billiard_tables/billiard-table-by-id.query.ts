import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export const useBilliardTableById = (id: BilliardTableId) => {
  const { billiardTablesService } = useApi();

  return useQuery({
    queryKey: ['tables', id],
    queryFn: async ({ signal }) => {
      return await billiardTablesService.getTableById(id, {
        abortSignal: signal,
      });
    },
  });
};
