import type {
  BilliardTablePhotoId,
  BilliardTablePhotoResponseBody,
} from '@/api/types/billiard-tables.types';
import type { EnumValue } from '@/types/utility.types';

import type {
  BilliardTableInputSchema,
  BilliardTableSchema,
} from './billiard-table-form.validation';

export const BilliardTableFormMode = {
  Disabled: 0,
  Create: 1,
  Edit: 2,
  EditStatus: 3,
} as const;

export type BilliardTableFormMode = EnumValue<typeof BilliardTableFormMode>;

export type BilliardTablePhotoDraftItem =
  | {
      kind: 'existing';
      key: string;
      photoId: BilliardTablePhotoId;
      photoUrl: string;
      photoFilename: string;
    }
  | {
      kind: 'new';
      key: string;
      file: File;
      photoUrl: string;
      photoFilename: string;
    };

export type BilliardTableFormSubmitPayload = {
  values: BilliardTableSchema;
  photoItems: BilliardTablePhotoDraftItem[];
  deletedPhotoIds: BilliardTablePhotoId[];
};

export type BilliardTableFormProps = {
  mode: BilliardTableFormMode;
  defaultValues?: Partial<BilliardTableInputSchema>;
  defaultPhotos?: BilliardTablePhotoResponseBody[];
  formId?: string;
  hideActions?: boolean;
  submitText: string;
  onSubmit: (
    payload: BilliardTableFormSubmitPayload,
  ) => Promise<unknown> | unknown;
  onCancel: () => void;
  isDisabled?: boolean;
};
