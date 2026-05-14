import type { UploadProps } from 'antd';

export type NewsCoverUploadProps = {
  coverImageUrl: string | null;
  isDisabled?: boolean;
  isPending?: boolean;
  onUpload: (file: File) => Promise<unknown>;
  onDelete: () => Promise<unknown>;
};

export type NewsCoverUploadChangeHandler = NonNullable<UploadProps['onChange']>;
