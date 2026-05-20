import type { FullBookingResponseBody } from '@/api/types/booking.types';

export type BookingHistoryCardProps = {
  booking: FullBookingResponseBody;
  onOpen?: (booking: FullBookingResponseBody) => void;
  subjectMode?: 'table' | 'user';
};
