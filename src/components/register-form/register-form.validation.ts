import z from 'zod';

import {
  MAX_NAME_LENGTH,
  MIN_NAME_LENGTH,
  MIN_PASSWORD_LENGTH,
} from '@/constants/users.constants';

export const registerSchema = z
  .object({
    email: z.email('Email должен быть валидным'),
    name: z
      .string('Это поле обязательно')
      .min(
        MIN_NAME_LENGTH,
        `Имя должно быть больше ${MIN_NAME_LENGTH} символов`,
      )
      .max(
        MAX_NAME_LENGTH,
        `Имя должно быть меньше ${MAX_NAME_LENGTH} символов`,
      ),
    surname: z
      .string('Это поле обязательно')
      .min(
        MIN_NAME_LENGTH,
        `Фамилия должна быть больше ${MIN_NAME_LENGTH} символов`,
      )
      .max(
        MAX_NAME_LENGTH,
        `Фамилия должна быть меньше ${MAX_NAME_LENGTH} символов`,
      ),
    password: z
      .string('Это поле обязательно')
      .min(
        MIN_PASSWORD_LENGTH,
        `Пароль должен быть не меньше ${MIN_PASSWORD_LENGTH} символов`,
      ),
    passwordRepeat: z
      .string('Это поле обязательно')
      .min(
        MIN_PASSWORD_LENGTH,
        `Пароль должен быть не меньше ${MIN_PASSWORD_LENGTH} символов`,
      ),
  })
  .refine(({ password, passwordRepeat }) => password === passwordRepeat, {
    message: 'Пароли должны совпадать',
    path: ['passwordRepeat'],
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
