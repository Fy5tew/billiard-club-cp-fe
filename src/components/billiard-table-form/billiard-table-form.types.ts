import type { ReactNode } from 'react';
import type { SubmitHandler } from 'react-hook-form';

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

export type BilliardTableFormProps = {
  mode: BilliardTableFormMode;
  defaultValues?: BilliardTableInputSchema;
  photoManager?: ReactNode;
  onSubmit: SubmitHandler<BilliardTableSchema>;
  onCancel: () => void;
};
