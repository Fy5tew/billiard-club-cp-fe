import dayjs, { type Dayjs } from 'dayjs';
import z from 'zod';

const requiredDate = z.custom<Dayjs>((value) => dayjs.isDayjs(value), {
  message: 'Это поле обязательно',
});

export const tournamentFormSchema = z
  .object({
    title: z
      .string('Это поле обязательно')
      .min(3, 'Название должно быть не короче 3 символов')
      .max(100, 'Название должно быть не длиннее 100 символов'),
    description: z
      .string()
      .max(2000, 'Описание должно быть не длиннее 2000 символов')
      .default(''),
    startAt: requiredDate,
    endAt: requiredDate,
    registrationDeadline: requiredDate,
    maxParticipants: z.coerce
      .number('Введите число')
      .int('Введите целое число')
      .gt(0, 'Количество участников должно быть больше 0'),
    entryFee: z.coerce
      .number('Введите число')
      .gte(0, 'Взнос не может быть отрицательным'),
    format: z
      .string()
      .max(255, 'Формат должен быть не длиннее 255 символов')
      .default(''),
    rules: z
      .string()
      .max(5000, 'Правила должны быть не длиннее 5000 символов')
      .default(''),
    prizeDescription: z
      .string()
      .max(1000, 'Описание призов должно быть не длиннее 1000 символов')
      .default(''),
  })
  .superRefine((data, context) => {
    if (data.startAt.valueOf() >= data.endAt.valueOf()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['endAt'],
        message: 'Дата окончания должна быть позже даты начала',
      });
    }

    if (data.registrationDeadline.valueOf() >= data.startAt.valueOf()) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['registrationDeadline'],
        message: 'Дедлайн регистрации должен быть раньше начала турнира',
      });
    }
  })
  .transform((data) => ({
    ...data,
    startAt: data.startAt.toISOString(),
    endAt: data.endAt.toISOString(),
    registrationDeadline: data.registrationDeadline.toISOString(),
    description: normalizeOptionalString(data.description),
    format: normalizeOptionalString(data.format),
    rules: normalizeOptionalString(data.rules),
    prizeDescription: normalizeOptionalString(data.prizeDescription),
  }));

const normalizeOptionalString = (value: string) => {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
};

export type TournamentFormSchema = z.infer<typeof tournamentFormSchema>;
export type TournamentFormInputSchema = z.input<typeof tournamentFormSchema>;
