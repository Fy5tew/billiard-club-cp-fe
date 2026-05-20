import type { Dayjs } from 'dayjs';

import type { BilliardTableId } from '@/api/types/billiard-tables.types';
import type { BookingStatus } from '@/api/types/booking.types';
import type { UserId } from '@/api/types/users.types';

export type BookingsFiltersState = {
  status: BookingStatus;
  includeOutdated: boolean;
  billiardTableId?: BilliardTableId;
  userId?: UserId;
  bookingDateRange?: [Dayjs, Dayjs];
  createdDateRange?: [Dayjs, Dayjs];
  minTotalCost?: number;
  maxTotalCost?: number;
};
