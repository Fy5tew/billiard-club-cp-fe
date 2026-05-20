import type { BilliardTableStatus } from '@/api/types/billiard-tables.types';

export type BilliardTablesFiltersState = {
  status: BilliardTableStatus;
  search?: string;
  minHourlyPrice?: number;
  maxHourlyPrice?: number;
};
