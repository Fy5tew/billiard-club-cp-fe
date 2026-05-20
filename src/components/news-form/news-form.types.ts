import type { SubmitHandler } from 'react-hook-form';

import type {
  NewsFormInputSchema,
  NewsFormSchema,
} from './news-form.validation';

export type NewsFormProps = {
  availableTags?: string[];
  defaultValues?: Partial<NewsFormInputSchema>;
  formId?: string;
  hideActions?: boolean;
  isDisabled?: boolean;
  isTagsLoading?: boolean;
  onEditorExpandedChange?: (isExpanded: boolean) => void;
  submitText: string;
  onSubmit: SubmitHandler<NewsFormSchema>;
  onCancel: () => void;
};
