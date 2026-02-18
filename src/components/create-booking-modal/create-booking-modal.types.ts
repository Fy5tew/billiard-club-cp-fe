import type { Dayjs } from 'dayjs';

import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export type CreateBookingModalProps = {
  visible: boolean;
  onCancel: () => void;
  tableId: BilliardTableId;
  tableTitle: string;
};

export type CreateBookingForm = {
  date: Dayjs;
  timeRange: [Dayjs, Dayjs];
};
