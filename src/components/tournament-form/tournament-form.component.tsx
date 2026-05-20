import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Space,
  Typography,
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type { FC } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';

import { PRICE_SYMBOL } from '@/constants/content.constants';

import styles from './tournament-form.styles.module.scss';
import {
  TournamentFormMode,
  type TournamentFormProps,
} from './tournament-form.types';
import {
  tournamentFormSchema,
  type TournamentFormInputSchema,
  type TournamentFormSchema,
} from './tournament-form.validation';

const MAX_ENTRY_FEE = 1000;
const MIN_PARTICIPANTS = 2;
const MAX_PARTICIPANTS = 128;

const buildDisabledTimeBounds = (
  current: Dayjs | null,
  options: {
    minMoments?: Dayjs[];
    maxMoments?: Dayjs[];
  },
) => {
  if (!current) {
    return {};
  }

  const disabledHours = new Set<number>();
  const disabledMinutesByHour = new Map<number, Set<number>>();

  (options.minMoments ?? [])
    .filter((moment) => current.isSame(moment, 'day'))
    .forEach((moment) => {
      for (let hour = 0; hour < moment.hour(); hour += 1) {
        disabledHours.add(hour);
      }

      const hourMinutes = disabledMinutesByHour.get(moment.hour()) ?? new Set();
      for (let minute = 0; minute <= moment.minute(); minute += 1) {
        hourMinutes.add(minute);
      }
      disabledMinutesByHour.set(moment.hour(), hourMinutes);
    });

  (options.maxMoments ?? [])
    .filter((moment) => current.isSame(moment, 'day'))
    .forEach((moment) => {
      for (let hour = moment.hour() + 1; hour < 24; hour += 1) {
        disabledHours.add(hour);
      }

      const hourMinutes = disabledMinutesByHour.get(moment.hour()) ?? new Set();
      for (let minute = moment.minute(); minute < 60; minute += 1) {
        hourMinutes.add(minute);
      }
      disabledMinutesByHour.set(moment.hour(), hourMinutes);
    });

  return {
    disabledHours: () =>
      Array.from(disabledHours).sort((left, right) => left - right),
    disabledMinutes: (selectedHour: number) =>
      Array.from(
        disabledMinutesByHour.get(selectedHour) ?? new Set<number>(),
      ).sort((left, right) => left - right),
  };
};

export const TournamentForm: FC<TournamentFormProps> = ({
  mode,
  defaultValues,
  formId = 'tournamentForm',
  hideActions = false,
  submitText,
  onSubmit,
  onCancel,
}) => {
  const isCreateMode = mode === TournamentFormMode.Create;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TournamentFormInputSchema, any, TournamentFormSchema>({
    defaultValues: {
      maxParticipants: 16,
      entryFee: 0,
      description: '',
      format: '',
      rules: '',
      prizeDescription: '',
      ...defaultValues,
    },
    resolver: zodResolver(tournamentFormSchema),
  });

  const startAt = useWatch({ control, name: 'startAt' });
  const endAt = useWatch({ control, name: 'endAt' });
  const now = dayjs();

  const disablePastDate = (current: Dayjs) => {
    return current.endOf('day').isBefore(now);
  };

  const disableStartDate = (current: Dayjs) => {
    if (disablePastDate(current)) {
      return true;
    }

    return !!endAt && current.startOf('day').isAfter(endAt.endOf('day'));
  };

  const disableEndDate = (current: Dayjs) => {
    if (disablePastDate(current)) {
      return true;
    }

    return !!startAt && current.endOf('day').isBefore(startAt.startOf('day'));
  };

  const disableRegistrationDeadlineDate = (current: Dayjs) => {
    if (disablePastDate(current)) {
      return true;
    }

    return !!startAt && current.startOf('day').isAfter(startAt.endOf('day'));
  };

  return (
    <Form
      id={formId}
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <div className={styles.sections}>
        <Card className={styles.fieldsCard}>
          <div className={styles.sectionHeader}>
            <Typography.Text className={styles.sectionEyebrow}>
              Основное
            </Typography.Text>
            <Typography.Title level={4} className={styles.sectionTitle}>
              Базовая информация
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionDescription}>
              Название, формат и описание турнира, которые увидят участники.
            </Typography.Paragraph>
          </div>

          <div className={styles.primaryFieldsGrid}>
            <Form.Item
              required
              label="Название"
              validateStatus={errors.title ? 'error' : ''}
              help={errors.title?.message}
            >
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input {...field} placeholder="Введите название турнира" />
                )}
              />
            </Form.Item>

            <Form.Item
              label="Формат"
              validateStatus={errors.format ? 'error' : ''}
              help={errors.format?.message}
            >
              <Controller
                name="format"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    placeholder="Например, олимпийская система"
                  />
                )}
              />
            </Form.Item>
          </div>

          <Form.Item
            className={styles.lastField}
            label="Описание"
            validateStatus={errors.description ? 'error' : ''}
            help={errors.description?.message}
          >
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Input.TextArea
                  {...field}
                  autoSize={false}
                  className={styles.largeTextarea}
                  placeholder="Кратко опишите суть турнира и условия участия"
                />
              )}
            />
          </Form.Item>
        </Card>

        <Card className={styles.fieldsCard}>
          <div className={styles.sectionHeader}>
            <Typography.Text className={styles.sectionEyebrow}>
              Расписание и регистрация
            </Typography.Text>
            <Typography.Title level={4} className={styles.sectionTitle}>
              Даты и ограничения
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionDescription}>
              Настройте время начала, окончания, дедлайн регистрации и базовые
              ограничения турнира.
            </Typography.Paragraph>
          </div>

          <div className={styles.scheduleFieldsGrid}>
            <Form.Item
              required
              label="Начало"
              validateStatus={errors.startAt ? 'error' : ''}
              help={errors.startAt?.message}
            >
              <Controller
                name="startAt"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    showTime
                    format="DD.MM.YYYY HH:mm"
                    placeholder="Выберите дату и время"
                    className={styles.fullWidth}
                    value={field.value ?? null}
                    disabledDate={disableStartDate}
                    disabledTime={(current) =>
                      buildDisabledTimeBounds(current, {
                        minMoments: [now],
                        maxMoments: endAt ? [endAt] : [],
                      })
                    }
                    onChange={(value) => field.onChange(value ?? undefined)}
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              label="Окончание"
              validateStatus={errors.endAt ? 'error' : ''}
              help={errors.endAt?.message}
            >
              <Controller
                name="endAt"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    showTime
                    format="DD.MM.YYYY HH:mm"
                    placeholder="Выберите дату и время"
                    className={styles.fullWidth}
                    value={field.value ?? null}
                    disabledDate={disableEndDate}
                    disabledTime={(current) =>
                      buildDisabledTimeBounds(current, {
                        minMoments: [now, ...(startAt ? [startAt] : [])],
                      })
                    }
                    onChange={(value) => field.onChange(value ?? undefined)}
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              label="Регистрация до"
              validateStatus={errors.registrationDeadline ? 'error' : ''}
              help={errors.registrationDeadline?.message}
            >
              <Controller
                name="registrationDeadline"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    showTime
                    format="DD.MM.YYYY HH:mm"
                    placeholder="Выберите дату и время"
                    className={styles.fullWidth}
                    value={field.value ?? null}
                    disabledDate={disableRegistrationDeadlineDate}
                    disabledTime={(current) =>
                      buildDisabledTimeBounds(current, {
                        minMoments: [now],
                        maxMoments: startAt ? [startAt] : [],
                      })
                    }
                    onChange={(value) => field.onChange(value ?? undefined)}
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              label="Взнос"
              extra={`От 0 до ${MAX_ENTRY_FEE} ${PRICE_SYMBOL}`}
              validateStatus={errors.entryFee ? 'error' : ''}
              help={errors.entryFee?.message}
            >
              <Controller
                name="entryFee"
                control={control}
                render={({ field }) => (
                  <InputNumber
                    {...field}
                    min={0}
                    max={MAX_ENTRY_FEE}
                    precision={2}
                    suffix={PRICE_SYMBOL}
                    className={styles.fullWidth}
                    placeholder="Введите сумму"
                    value={field.value}
                    onChange={(value) => field.onChange(value ?? undefined)}
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              label="Максимум участников"
              extra={`От ${MIN_PARTICIPANTS} до ${MAX_PARTICIPANTS} человек`}
              validateStatus={errors.maxParticipants ? 'error' : ''}
              help={errors.maxParticipants?.message}
            >
              <Controller
                name="maxParticipants"
                control={control}
                render={({ field }) => (
                  <InputNumber
                    {...field}
                    min={MIN_PARTICIPANTS}
                    max={MAX_PARTICIPANTS}
                    className={styles.fullWidth}
                    placeholder="Введите число"
                    value={field.value}
                    onChange={(value) => field.onChange(value ?? undefined)}
                  />
                )}
              />
            </Form.Item>
          </div>
        </Card>

        <Card className={styles.fieldsCard}>
          <div className={styles.sectionHeader}>
            <Typography.Text className={styles.sectionEyebrow}>
              Правила и призы
            </Typography.Text>
            <Typography.Title level={4} className={styles.sectionTitle}>
              Дополнительная информация
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionDescription}>
              Эти поля помогут участникам заранее понять правила проведения и
              призовой фонд турнира.
            </Typography.Paragraph>
          </div>

          <div className={styles.textareasGrid}>
            <Form.Item
              className={styles.lastField}
              label="Правила"
              validateStatus={errors.rules ? 'error' : ''}
              help={errors.rules?.message}
            >
              <Controller
                name="rules"
                control={control}
                render={({ field }) => (
                  <Input.TextArea
                    {...field}
                    autoSize={false}
                    className={styles.mediumTextarea}
                    placeholder="Опишите правила турнира"
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              className={styles.lastField}
              label="Описание призов"
              validateStatus={errors.prizeDescription ? 'error' : ''}
              help={errors.prizeDescription?.message}
            >
              <Controller
                name="prizeDescription"
                control={control}
                render={({ field }) => (
                  <Input.TextArea
                    {...field}
                    autoSize={false}
                    className={styles.mediumTextarea}
                    placeholder="Опишите призовой фонд"
                  />
                )}
              />
            </Form.Item>
          </div>
        </Card>
      </div>

      {!hideActions && (
        <Form.Item className={styles.actionsRow}>
          <Space wrap size="middle">
            <Button
              type="primary"
              htmlType="submit"
              className={styles.submitButton}
            >
              {submitText ??
                (isCreateMode ? 'Создать турнир' : 'Сохранить изменения')}
            </Button>
            <Button
              danger
              type="default"
              htmlType="reset"
              onClick={onCancel}
              className={styles.cancelButton}
            >
              Отменить
            </Button>
          </Space>
        </Form.Item>
      )}
    </Form>
  );
};
