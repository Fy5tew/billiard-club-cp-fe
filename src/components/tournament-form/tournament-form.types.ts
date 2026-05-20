import type { SubmitHandler } from 'react-hook-form';

import type { EnumValue } from '@/types/utility.types';

import type {
  TournamentFormInputSchema,
  TournamentFormSchema,
} from './tournament-form.validation';

export const TournamentFormMode = {
  Create: 0,
  Edit: 1,
} as const;

export type TournamentFormMode = EnumValue<typeof TournamentFormMode>;

export type TournamentFormProps = {
  mode: TournamentFormMode;
  defaultValues?: Partial<TournamentFormInputSchema>;
  formId?: string;
  hideActions?: boolean;
  submitText?: string;
  onSubmit: SubmitHandler<TournamentFormSchema>;
  onCancel: () => void;
};
