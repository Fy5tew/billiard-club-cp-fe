import type { EnumValue } from '@/types/utility.types';

import type {
  BilliardTableId,
  BilliardTableResponseBody,
  BilliardTableType,
} from './billiard-tables.types';
import type { UserId, UserResponseBody } from './users.types';

export type BookingId = string;

export const BookingStatus = {
  Pending: 0,
  Cancelled: 1,
  Confirmed: 2,
  Rejected: 3,
  Paid: 4,
  Outdated: 10,
} as const;

export type BookingStatus = EnumValue<typeof BookingStatus>;

export type BookingResponseBody = {
  id: BookingId;
  userId: UserId | null;
  billiardTableId: BilliardTableId | null;
  status: BookingStatus;
  startTime: string;
  endTime: string;
  totalCost: number;
};

export type FullBookingResponseBody = {
  id: BookingId;
  user: UserResponseBody | null;
  userId: UserId | null;
  billiardTable: BilliardTableResponseBody | null;
  billiardTableId: BilliardTableId | null;
  status: BookingStatus;
  startTime: string;
  endTime: string;
  totalCost: number;
  createdAt: string;
  updatedAt: string;
};

export type BookingsQueryParams = Partial<{
  status: BookingStatus;
  userId: UserId;
  billiardTableId: BilliardTableId;
  startDateFrom: string;
  startDateTo: string;
  createdFrom: string;
  createdTo: string;
  minTotalCost: number;
  maxTotalCost: number;
}>;

export type CreateBookingRequestBody = {
  billiardTableId: BilliardTableId;
  startTime: string;
  endTime: string;
};

export type CreateBookingManualRequestBody = {
  billiardTableId: BilliardTableId;
  userId: UserId;
  startTime: string;
  endTime: string;
};

export type AvailableBilliardTablesQueryParams = {
  type: BilliardTableType;
  startTime: string;
  endTime: string;
};

export type AvailableBilliardTableResponseBody = Pick<
  BilliardTableResponseBody,
  'id' | 'title' | 'type' | 'hourlyPrice'
> & {
  totalCost: number;
};

export type UpdateBookingStatusRequestBody = {
  status: BookingStatus;
};

export type GetBookedSlotsQueryParams = {
  date: string;
};

export type BookedSlotResponseBody = {
  start: string;
  end: string;
};
