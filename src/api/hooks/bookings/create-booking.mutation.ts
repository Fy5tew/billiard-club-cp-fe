import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { CreateBookingRequestBody } from '@/api/types/booking.types';

export const useCreateBooking = () => {
  const queryClient = useQueryClient();
  const { bookingsService } = useApi();

  return useMutation({
    mutationFn: async (data: CreateBookingRequestBody) => {
      return await bookingsService.createBooking(data);
    },
    onSuccess: async (data) => {
      await queryClient.refetchQueries({ queryKey: ['bookings'] });
      await queryClient.refetchQueries({ queryKey: ['bookings', 'my'] });
      await queryClient.refetchQueries({
        queryKey: ['booked-slots', data.billiardTableId],
      });
      await queryClient.refetchQueries({
        queryKey: ['available-billiard-tables'],
      });
      await queryClient.refetchQueries({
        queryKey: ['upcoming-bookings'],
      });
    },
  });
};
