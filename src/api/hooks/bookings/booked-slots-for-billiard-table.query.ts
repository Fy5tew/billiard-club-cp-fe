import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';
import type { GetBookedSlotsQueryParams } from '@/api/types/booking.types';

export const useBookedSlotsForBilliardTable = (
  id: BilliardTableId | undefined,
  params: GetBookedSlotsQueryParams,
) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['booked-slots', id, params.date],
    queryFn: async ({ signal }) => {
      return await bookingsService.getBookedSlotsForBilliardTable(id!, params, {
        abortSignal: signal,
      });
    },
    enabled: !!id,
  });
};
