import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useMyBookings = (enabled = true) => {
  const accessToken = useAuthStore(selectAccessToken);
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', 'my'],
    queryFn: async ({ signal }) => {
      return await bookingsService.getMyBookings({ abortSignal: signal });
    },
    enabled: enabled && !!accessToken,
  });
};
