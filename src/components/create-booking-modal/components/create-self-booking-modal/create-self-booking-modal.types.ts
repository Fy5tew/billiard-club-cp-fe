import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export type CreateSelfBookingModalProps = {
  visible: boolean;
  onCancel: () => void;
  tableId: BilliardTableId;
  tableTitle: string;
  hourlyPrice: number;
};
