import z from 'zod';

import { MIN_PASSWORD_LENGTH } from '@/constants/users.constants';

export const loginSchema = z.object({
  email: z.email('Email должен быть валидным'),
  password: z
    .string('Это поле обязательно')
    .min(
      MIN_PASSWORD_LENGTH,
      `Пароль должен быть не меньше ${MIN_PASSWORD_LENGTH} символов`,
    ),
});

export type LoginSchema = z.infer<typeof loginSchema>;
