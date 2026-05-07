import type {
  BilliardTableStatus,
  BilliardTableType,
} from '@/api/types/billiard-tables.types';

export type BilliardTablesFiltersState = {
  status: BilliardTableStatus;
  search?: string;
  type?: BilliardTableType;
  minHourlyPrice?: number;
  maxHourlyPrice?: number;
};
