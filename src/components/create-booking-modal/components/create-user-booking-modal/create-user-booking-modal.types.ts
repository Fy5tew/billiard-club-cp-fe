import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export type CreateUserBookingModalProps = {
  visible: boolean;
  onCancel: () => void;
  tableId: BilliardTableId;
  tableTitle: string;
  hourlyPrice: number;
};
