import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BookingId } from '@/api/types/booking.types';

export const useBookingById = (id: BookingId) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', id],
    queryFn: async ({ signal }) => {
      return await bookingsService.getById(id, { abortSignal: signal });
    },
  });
};
