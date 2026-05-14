import type { ReactNode } from 'react';

export type NewsFormPageProps = {
  title: string;
  formId: string;
  submitText: string;
  isSubmitDisabled?: boolean;
  isSpinning?: boolean;
  onCancel: () => void;
  children: ReactNode;
};
