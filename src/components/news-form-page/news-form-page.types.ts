import type { ReactNode } from 'react';

export type NewsFormPageProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  formId: string;
  submitText: string;
  isEditorExpanded?: boolean;
  isSubmitDisabled?: boolean;
  isSpinning?: boolean;
  onCancel: () => void;
  children: ReactNode;
};
