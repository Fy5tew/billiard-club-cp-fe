import type { SubmitHandler } from 'react-hook-form';

import type { LoginSchema } from './login-form.validation';

export type LoginFormProps = {
  onSubmit: SubmitHandler<LoginSchema>;
};
