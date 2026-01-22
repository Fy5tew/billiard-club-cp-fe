import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export type CreateBookingModalProps = {
  visible: boolean;
  onCancel: () => void;
  tableId: BilliardTableId;
  tableTitle: string;
};
