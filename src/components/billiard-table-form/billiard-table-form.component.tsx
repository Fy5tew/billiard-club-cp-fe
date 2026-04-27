import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Flex, Form, Input, InputNumber, Select, Space } from 'antd';
import type { FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

import {
  DEFAULT_BILLIARD_TABLE_STATUS,
  MIN_HOURLY_PRICE,
} from '@/constants/billiard-tables.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';

import styles from './billiard-table-form.styles.module.scss';
import {
  BilliardTableFormMode,
  type BilliardTableFormProps,
} from './billiard-table-form.types';
import {
  billiardTableSchema,
  type BilliardTableInputSchema,
  type BilliardTableSchema,
} from './billiard-table-form.validation';
import { STATUS_OPTIONS, TYPE_OPTIONS } from './billiard-table-from.constants';

export const BilliardTableForm: FC<BilliardTableFormProps> = ({
  mode,
  defaultValues,
  photoManager,
  onSubmit,
  onCancel,
}) => {
  const isCreating = mode === BilliardTableFormMode.Create;
  const isEditingStatus = mode === BilliardTableFormMode.EditStatus;
  const isDisabled = mode === BilliardTableFormMode.Disabled;

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BilliardTableInputSchema, any, BilliardTableSchema>({
    defaultValues: {
      status: DEFAULT_BILLIARD_TABLE_STATUS,
      hourlyPrice: MIN_HOURLY_PRICE,
      ...defaultValues,
    },
    resolver: zodResolver(billiardTableSchema),
  });

  return (
    <Form
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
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
            <Input
              {...field}
              placeholder="Введите название"
              disabled={isDisabled || isEditingStatus}
            />
          )}
        />
      </Form.Item>
      <Form.Item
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
              placeholder="Введите описание"
              disabled={isDisabled || isEditingStatus}
            />
          )}
        />
      </Form.Item>
      <Flex justify="space-between" gap="large">
        <Form.Item
          required
          label="Стоимость часа"
          validateStatus={errors.hourlyPrice ? 'error' : ''}
          help={errors.hourlyPrice?.message}
          style={{ flex: 1 }}
        >
          <Controller
            name="hourlyPrice"
            control={control}
            render={({ field }) => (
              <InputNumber
                {...field}
                placeholder="Введите цену"
                min={MIN_HOURLY_PRICE}
                suffix={PRICE_SYMBOL}
                disabled={isDisabled || isEditingStatus}
                style={{ width: '100%' }}
              />
            )}
          />
        </Form.Item>
        <Form.Item
          required
          label="Тип стола"
          validateStatus={errors.type ? 'error' : ''}
          help={errors.type?.message}
          style={{ flex: 1 }}
        >
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={TYPE_OPTIONS}
                placeholder="Выберите тип стола"
                disabled={isDisabled || isEditingStatus}
              />
            )}
          />
        </Form.Item>
        <Form.Item
          required
          label="Статус стола"
          validateStatus={errors.status ? 'error' : ''}
          help={
            errors.status?.message || isCreating
              ? 'Статус стола можно изменить после создания'
              : ''
          }
          style={{ flex: 1 }}
        >
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={STATUS_OPTIONS}
                placeholder="Выберите статус стола"
                disabled={isDisabled || isCreating}
              />
            )}
          />
        </Form.Item>
      </Flex>
      {photoManager}
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" disabled={isDisabled}>
            {isCreating ? 'Создать' : 'Сохранить изменения'}
          </Button>
          <Button danger type="default" htmlType="reset" onClick={onCancel}>
            Отменить
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
