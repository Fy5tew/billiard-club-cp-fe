import type { UploadProps } from 'antd';

import type {
  BilliardTablePhotoId,
  BilliardTablePhotoResponseBody,
} from '@/api/types/billiard-tables.types';

export type BilliardTablePhotoManagerProps = {
  photos: BilliardTablePhotoResponseBody[];
  isPending?: boolean;
  onUpload: (files: File[]) => Promise<unknown>;
  onDelete: (photoId: BilliardTablePhotoId) => Promise<unknown>;
  onReorder: (photoIds: BilliardTablePhotoId[]) => Promise<unknown>;
};

export type BilliardTablePhotoManagerItemProps = {
  photo: BilliardTablePhotoResponseBody;
  isPending: boolean;
  isFirst: boolean;
  isLast: boolean;
  onDelete: (photoId: BilliardTablePhotoId) => Promise<unknown>;
  onMoveBackward: (photoId: BilliardTablePhotoId) => Promise<unknown>;
  onMoveForward: (photoId: BilliardTablePhotoId) => Promise<unknown>;
};

export type BilliardTablePhotoUploadChangeHandler = NonNullable<
  UploadProps['onChange']
>;
