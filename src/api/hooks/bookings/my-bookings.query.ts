import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useMyBookings = () => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', 'my'],
    queryFn: async ({ signal }) => {
      return await bookingsService.getMyBookings({ abortSignal: signal });
    },
  });
};
