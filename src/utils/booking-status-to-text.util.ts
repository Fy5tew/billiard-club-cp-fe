import { BookingStatus } from '@/api/types/booking.types';

export const bookingStatusToText = (status: BookingStatus): string => {
  return {
    [BookingStatus.Pending]: 'На рассмотрении',
    [BookingStatus.Cancelled]: 'Отменена',
    [BookingStatus.Rejected]: 'Отклонена',
    [BookingStatus.Confirmed]: 'Одобрена',
    [BookingStatus.Paid]: 'Оплачена',
  }[status];
};
