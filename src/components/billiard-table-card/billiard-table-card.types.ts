import type { BilliardTableResponseBody } from '@/api/types/billiard-tables.types';

export type BilliardTableCardProps = {
  table: BilliardTableResponseBody;
  onClick?: (table: BilliardTableResponseBody) => void;
};
