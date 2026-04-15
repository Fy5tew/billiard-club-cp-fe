import { zodResolver } from '@hookform/resolvers/zod';
import { Button, DatePicker, Form, Input, InputNumber, Space } from 'antd';
import type { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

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

export const TournamentForm: FC<TournamentFormProps> = ({
  mode,
  defaultValues,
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

  return (
    <Form
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <div className={styles.topGrid}>
        <div className={styles.leftColumn}>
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
            className={styles.flexField}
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
                  className={styles.descriptionTextarea}
                  style={{ height: 160, resize: 'none' }}
                  placeholder="Краткое описание турнира"
                />
              )}
            />
          </Form.Item>
        </div>

        <div className={styles.rightColumn}>
          <Form.Item
            className={styles.flexField}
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
                  className={styles.sideTextarea}
                  style={{ height: 96, resize: 'none' }}
                  placeholder="Опишите правила турнира"
                />
              )}
            />
          </Form.Item>

          <Form.Item
            className={styles.flexField}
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
                  className={styles.sideTextarea}
                  style={{ height: 96, resize: 'none' }}
                  placeholder="Опишите призовой фонд"
                />
              )}
            />
          </Form.Item>
        </div>
      </div>

      <div className={styles.fieldsGrid}>
        <Form.Item
          label="Формат"
          validateStatus={errors.format ? 'error' : ''}
          help={errors.format?.message}
        >
          <Controller
            name="format"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Например, олимпийская система" />
            )}
          />
        </Form.Item>

        <Form.Item
          required
          label="Взнос"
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
          validateStatus={errors.maxParticipants ? 'error' : ''}
          help={errors.maxParticipants?.message}
        >
          <Controller
            name="maxParticipants"
            control={control}
            render={({ field }) => (
              <InputNumber
                {...field}
                min={1}
                className={styles.fullWidth}
                placeholder="Введите число"
                value={field.value}
                onChange={(value) => field.onChange(value ?? undefined)}
              />
            )}
          />
        </Form.Item>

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
                onChange={(value) => field.onChange(value ?? undefined)}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          required
          label="Дедлайн регистрации"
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
                onChange={(value) => field.onChange(value ?? undefined)}
              />
            )}
          />
        </Form.Item>
      </div>

      <Form.Item className={styles.actions}>
        <Space>
          <Button type="primary" htmlType="submit">
            {isCreateMode ? 'Создать турнир' : 'Сохранить изменения'}
          </Button>
          <Button danger type="default" htmlType="reset" onClick={onCancel}>
            Отменить
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
