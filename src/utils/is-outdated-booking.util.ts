import dayjs from 'dayjs';

import {
  BookingStatus,
  type BookingResponseBody,
} from '@/api/types/booking.types';

export const isOutdatedBooking = ({
  status,
  startTime,
  endTime,
}: BookingResponseBody) => {
  switch (status) {
    case BookingStatus.Pending:
      return dayjs(startTime).utc().isBefore(dayjs().utc());
    case BookingStatus.Confirmed:
      return dayjs(endTime).utc().isBefore(dayjs().utc());
    default:
      return false;
  }
};
