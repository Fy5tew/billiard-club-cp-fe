import type { ReactNode } from 'react';

export type BilliardTableFormPageProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  formId: string;
  submitText: string;
  isSubmitDisabled?: boolean;
  isSpinning?: boolean;
  onCancel: () => void;
  children: ReactNode;
};
