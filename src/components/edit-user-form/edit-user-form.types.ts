import type { SubmitHandler } from 'react-hook-form';

import type { EnumValue } from '@/types/utility.types';

import type { EditUserSchema } from './edit-user-form.validation';

export const EditUserFormMode = {
  EditProfile: 0,
  EditUser: 1,
} as const;

export type EditUserFormMode = EnumValue<typeof EditUserFormMode>;

export type EditUserFormProps = {
  mode: EditUserFormMode;
  defaultValues: EditUserSchema;
  formId?: string;
  hideActions?: boolean;
  submitText?: string;
  onSubmit: SubmitHandler<EditUserSchema>;
  onCancel: () => void;
};
