import type { EnumValue } from '@/types/utility.types';

export type BilliardTableId = string;
export type BilliardTablePhotoId = string;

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

export type BilliardTablePhotoResponseBody = {
  id: BilliardTablePhotoId;
  photoUrl: string;
  photoFilename: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type BilliardTableResponseBody = {
  id: BilliardTableId;
  title: string;
  description: string;
  type: BilliardTableType;
  status: BilliardTableStatus;
  hourlyPrice: number;
  photos: BilliardTablePhotoResponseBody[];
};

export type SimplifiedBilliardTableResponseBody = Pick<
  BilliardTableResponseBody,
  'id' | 'title'
>;

export type BilliardTablesQueryParams = Partial<{
  search: string;
  status: BilliardTableStatus;
  type: BilliardTableType;
  minHourlyPrice: number;
  maxHourlyPrice: number;
}>;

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

export type ReorderBilliardTablePhotosRequestBody = {
  photoIds: BilliardTablePhotoId[];
};

export type UpdateBilliardTablePhotosRequestBody = Partial<{
  photoIdsToDelete: BilliardTablePhotoId[];
  orderedPhotoIds: BilliardTablePhotoId[];
}>;
