import z from 'zod';

import {
  BilliardTableStatus,
  BilliardTableType,
} from '@/api/types/billiard-tables.types';
import {
  DEFAULT_BILLIARD_TABLE_STATUS,
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
  MIN_DESCRIPTION_LENGTH,
  MIN_HOURLY_PRICE,
  MIN_TITLE_LENGTH,
} from '@/constants/billiard-tables.constants';

export const billiardTableSchema = z.object({
  id: z.string().optional(),
  title: z
    .string('Это поле обязательно')
    .min(
      MIN_TITLE_LENGTH,
      `Название должно быть больше ${MIN_TITLE_LENGTH} символов`,
    )
    .max(
      MAX_TITLE_LENGTH,
      `Название должно быть меньше ${MAX_TITLE_LENGTH} символов`,
    ),
  description: z
    .string()
    .refine((val) => val.length === 0 || val.length >= MIN_DESCRIPTION_LENGTH, {
      message: `Описание должно быть больше ${MIN_DESCRIPTION_LENGTH} символов`,
    })
    .max(
      MAX_DESCRIPTION_LENGTH,
      `Описание должно быть меньше ${MAX_DESCRIPTION_LENGTH} символов`,
    )
    .default(''),
  type: z.enum(BilliardTableType, 'Это поле обязательно'),
  status: z
    .enum(BilliardTableStatus, 'Это поле обязательно')
    .default(DEFAULT_BILLIARD_TABLE_STATUS),
  hourlyPrice: z.coerce
    .number('Введите число')
    .min(
      MIN_HOURLY_PRICE,
      `Стоимость часа не может быть меньше ${MIN_HOURLY_PRICE}р`,
    )
    .default(MIN_HOURLY_PRICE),
});

export type BilliardTableSchema = z.infer<typeof billiardTableSchema>;

export type BilliardTableInputSchema = z.input<typeof billiardTableSchema>;
