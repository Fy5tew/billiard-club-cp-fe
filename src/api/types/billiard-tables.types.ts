import type { EnumValue } from '@/types/utility.types';

export type BilliardTableId = string;

export const BilliardTableType = {
  POOL: 'POOL',
  SNOOKER: 'SNOOKER',
  RUSSIAN_BILLIARDS: 'RUSSIAN_BILLIARDS',
  CAROM: 'CAROM',
  ENGLISH_BILLIARDS: 'ENGLISH_BILLIARDS',
} as const;

export type BilliardTableType = EnumValue<typeof BilliardTableType>;

export const BilliardTableStatus = {
  Available: 'Available',
  Blocked: 'Blocked',
  Maintenance: 'Maintenance',
} as const;

export type BilliardTableStatus = EnumValue<typeof BilliardTableStatus>;

export type BilliardTableResponseBody = {
  id: BilliardTableId;
  title: string;
  description: string;
  type: BilliardTableType;
  status: BilliardTableStatus;
  hourlyPrice: number;
};

export type CreateBilliardTableRequestBody = {
  title: string;
  description: string;
  type: BilliardTableType;
  hourlyPrice: number;
};

export type UpdateBilliardTableRequestBody = Partial<{
  title: string;
  description: string;
  type: BilliardTableType;
  status: BilliardTableStatus;
  hourlyPrice: number;
}>;

export type UpdateBilliardTableStatusRequestBody = Partial<{
  status: BilliardTableStatus;
}>;
