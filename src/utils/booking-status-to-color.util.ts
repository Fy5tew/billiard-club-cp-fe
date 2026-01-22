import type { PresetStatusColorType } from 'antd/es/_util/colors';

import { BookingStatus } from '@/api/types/booking.types';

export const bookingStatusToColor = (
  status: BookingStatus,
): PresetStatusColorType => {
  const statusesColors: Record<BookingStatus, PresetStatusColorType> = {
    [BookingStatus.Pending]: 'default',
    [BookingStatus.Cancelled]: 'default',
    [BookingStatus.Rejected]: 'error',
    [BookingStatus.Confirmed]: 'success',
    [BookingStatus.Paid]: 'success',
  };
  return statusesColors[status];
};
