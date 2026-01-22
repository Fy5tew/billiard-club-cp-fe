import type { BilliardTableResponse } from '@/api/types/billiard-tables.types';

export type BilliardTableCardProps = {
  table: BilliardTableResponse;
  onClick?: (table: BilliardTableResponse) => void;
};
