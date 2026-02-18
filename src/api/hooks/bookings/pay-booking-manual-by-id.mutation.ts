import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BookingId } from '@/api/types/booking.types';

export const usePayBookingManualById = (id: BookingId) => {
  const queryClient = useQueryClient();
  const { bookingsService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await bookingsService.payManual(id);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['bookings'] });
      await queryClient.refetchQueries({ queryKey: ['bookings', id] });
      await queryClient.refetchQueries({ queryKey: ['bookings', 'my'] });
      await queryClient.refetchQueries({
        queryKey: ['upcoming-bookings'],
      });
    },
  });
};
