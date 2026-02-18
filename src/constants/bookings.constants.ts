import { BookingStatus } from '@/api/types/booking.types';

export const OUTDATED_BOOKING_STATUSES: BookingStatus[] = [
  BookingStatus.Pending,
  BookingStatus.Confirmed,
];
