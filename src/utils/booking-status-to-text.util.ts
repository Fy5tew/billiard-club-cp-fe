import { BookingStatus } from '@/api/types/booking.types';

export const bookingStatusToText = (status: BookingStatus): string => {
  return {
    [BookingStatus.Pending]: 'На рассмотрении',
    [BookingStatus.Cancelled]: 'Отменено',
    [BookingStatus.Rejected]: 'Отклонено',
    [BookingStatus.Confirmed]: 'Одобрено',
    [BookingStatus.Paid]: 'Оплачено',
    [BookingStatus.Outdated]: 'Просрочено',
  }[status];
};
