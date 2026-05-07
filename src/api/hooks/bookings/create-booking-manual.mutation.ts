import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { CreateBookingManualRequestBody } from '@/api/types/booking.types';

export const useCreateBookingManual = () => {
  const queryClient = useQueryClient();
  const { bookingsService } = useApi();

  return useMutation({
    mutationFn: async (data: CreateBookingManualRequestBody) => {
      return await bookingsService.createBookingManual(data);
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
    },
  });
};
