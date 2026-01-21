import z from 'zod';

import { UserRole, UserStatus } from '@/api/types/users.types';
import { MAX_FILE_SIZE } from '@/constants/content.constants';
import { MAX_NAME_LENGTH, MIN_NAME_LENGTH } from '@/constants/users.constants';

export const editUserSchema = z.object({
  id: z.string(),
  name: z
    .string('Это поле обязательно')
    .min(MIN_NAME_LENGTH, `Имя должно быть больше ${MIN_NAME_LENGTH} символов`)
    .max(MAX_NAME_LENGTH, `Имя должно быть меньше ${MAX_NAME_LENGTH} символов`),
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
  role: z.enum(UserRole),
  status: z.enum(UserStatus),
  photoUrl: z
    .any()
    .refine((file) => {
      if (!(file instanceof File)) return true;
      return file.size <= MAX_FILE_SIZE;
    }, `Файл слишком большой. Максимальный размер — 5 МБ`)
    .nullable(),
});

export type EditUserSchema = z.infer<typeof editUserSchema>;
