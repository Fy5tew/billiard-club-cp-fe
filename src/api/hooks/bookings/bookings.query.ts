import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BookingsQueryParams } from '@/api/types/booking.types';

export const useBookings = (
  params: BookingsQueryParams = {},
  enabled = true,
) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', 'list', params, enabled],
    enabled,
    queryFn: async ({ signal }) => {
      return await bookingsService.getBookings(params, {
        abortSignal: signal,
      });
    },
  });
};
