import type { UploadProps } from 'antd';

import type { BilliardTablePhotoDraftItem } from '@/components/billiard-table-form/billiard-table-form.types';

export type BilliardTablePhotosEditorProps = {
  items: BilliardTablePhotoDraftItem[];
  isDisabled?: boolean;
  onUpload: (files: File[]) => void;
  onDelete: (itemKey: string) => void;
  onMoveBackward: (itemKey: string) => void;
  onMoveForward: (itemKey: string) => void;
};

export type BilliardTablePhotoUploadChangeHandler = NonNullable<
  UploadProps['onChange']
>;
