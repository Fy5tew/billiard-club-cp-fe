import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';
import type { GetFreeSlotsQueryParams } from '@/api/types/booking.types';

export const useFreeSlotsForBilliardTable = (
  id: BilliardTableId,
  params: GetFreeSlotsQueryParams,
) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['free-slots', id],
    queryFn: async ({ signal }) => {
      return await bookingsService.getFreeSlotsForBilliardTable(id, params, {
        abortSignal: signal,
      });
    },
  });
};
