import type { SubmitHandler } from 'react-hook-form';

import type { RegisterSchema } from './register-form.validation';

export type RegisterFormProps = {
  onSubmit: SubmitHandler<RegisterSchema>;
};
