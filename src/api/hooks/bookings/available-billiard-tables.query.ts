import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { AvailableBilliardTablesQueryParams } from '@/api/types/booking.types';

export const useAvailableBilliardTables = (
  params: AvailableBilliardTablesQueryParams | null,
) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['available-billiard-tables', params],
    queryFn: async ({ signal }) => {
      return await bookingsService.getAvailableTables(params!, {
        abortSignal: signal,
      });
    },
    enabled: !!params,
  });
};
