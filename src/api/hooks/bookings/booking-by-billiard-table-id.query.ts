import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useBookingByTableId = (id: UserId) => {
  const { bookingsService } = useApi();

  return useQuery({
    queryKey: ['bookings', 'tables', id],
    queryFn: async ({ signal }) => {
      return await bookingsService.getByTableId(id, { abortSignal: signal });
    },
  });
};
