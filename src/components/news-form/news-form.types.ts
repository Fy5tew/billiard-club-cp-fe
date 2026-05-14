import type { ReactNode } from 'react';
import type { SubmitHandler } from 'react-hook-form';

import type {
  NewsFormInputSchema,
  NewsFormSchema,
} from './news-form.validation';

export type NewsFormProps = {
  availableTags?: string[];
  defaultValues?: Partial<NewsFormInputSchema>;
  coverUpload?: ReactNode;
  formId?: string;
  hideActions?: boolean;
  isDisabled?: boolean;
  isTagsLoading?: boolean;
  submitText: string;
  onSubmit: SubmitHandler<NewsFormSchema>;
  onCancel: () => void;
};
