import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useBookingByUserId = (id: UserId) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', 'users', id],
    queryFn: async ({ signal }) => {
      return await bookingsService.getByUserId(id, { abortSignal: signal });
    },
  });
};
