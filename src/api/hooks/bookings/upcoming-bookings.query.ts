import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useUpcomingBookings = () => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['upcoming-bookings'],
    queryFn: async ({ signal }) => {
      return await bookingsService.getUpcomingBookings({ abortSignal: signal });
    },
  });
};
