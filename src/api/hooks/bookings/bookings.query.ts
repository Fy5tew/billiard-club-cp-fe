import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useBookings = () => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings'],
    queryFn: async ({ signal }) => {
      return await bookingsService.getBookings({ abortSignal: signal });
    },
  });
};
