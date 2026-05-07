import type { Dayjs } from 'dayjs';

import type { BilliardTableId } from '@/api/types/billiard-tables.types';
import type { UserId } from '@/api/types/users.types';

export type CreateBookingModalProps = {
  mode: 'self' | 'user';
  visible: boolean;
  onCancel: () => void;
  tableId: BilliardTableId;
  tableTitle: string;
  hourlyPrice: number;
};

export type CreateBookingForm = {
  date: Dayjs;
  timeRange: [Dayjs, Dayjs];
  userId: UserId;
};
