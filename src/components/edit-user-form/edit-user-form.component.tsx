import { UserOutlined } from '@ant-design/icons';
import { zodResolver } from '@hookform/resolvers/zod';
import { Avatar, Button, Form, Input, Select, Space, Upload } from 'antd';
import { useEffect, useState, type FC, type ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { ROLE_OPTIONS, STATUS_OPTIONS } from './edit-user-form.constants';
import styles from './edit-user-form.styles.module.scss';
import {
  EditUserFormMode,
  type EditUserFormProps,
} from './edit-user-form.types';
import {
  editUserSchema,
  type EditUserSchema,
} from './edit-user-form.validation';

export const EditUserForm: FC<EditUserFormProps> = ({
  mode,
  defaultValues,
  onSubmit,
  onCancel,
}) => {
  const isEditingUser = mode === EditUserFormMode.EditUser;

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EditUserSchema>({
    defaultValues,
    resolver: zodResolver(editUserSchema),
  });

  const photoValue = watch('photoUrl');
  const [preview, setPreview] = useState<string | null>(null);
  const avatarSrc =
    preview || (typeof photoValue === 'string' ? photoValue : undefined);

  useEffect(() => {
    if (photoValue instanceof File) {
      const objectUrl = URL.createObjectURL(photoValue);
      setPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
    setPreview(null);
  }, [photoValue]);

  return (
    <Form
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <Form.Item
        label="Фото профиля"
        validateStatus={errors.photoUrl ? 'error' : ''}
        help={errors.photoUrl?.message as ReactNode}
      >
        <Controller
          name="photoUrl"
          control={control}
          render={({ field }) => (
            <Space size="large">
              <Avatar src={avatarSrc} icon={<UserOutlined />} size={96} />
              <Space orientation="vertical">
                <Upload
                  accept="image/*"
                  showUploadList={false}
                  beforeUpload={(file) => {
                    field.onChange(file);
                    return false;
                  }}
                >
                  <Button type="primary">Выбрать фото</Button>
                </Upload>
                <Button
                  danger
                  onClick={() => field.onChange(null)}
                  disabled={!photoValue}
                >
                  Удалить фото
                </Button>
              </Space>
            </Space>
          )}
        />
      </Form.Item>
      <Form.Item
        required
        label="Имя"
        validateStatus={errors.name ? 'error' : ''}
        help={errors.name?.message}
      >
        <Controller
          name="name"
          control={control}
          render={({ field }) => <Input {...field} placeholder="Введите имя" />}
        />
      </Form.Item>
      <Form.Item
        required
        label="Фамилия"
        validateStatus={errors.surname ? 'error' : ''}
        help={errors.surname?.message}
      >
        <Controller
          name="surname"
          control={control}
          render={({ field }) => (
            <Input {...field} placeholder="Введите фамилию" />
          )}
        />
      </Form.Item>
      {isEditingUser && (
        <>
          <Form.Item
            label="Роль"
            validateStatus={errors.role ? 'error' : ''}
            help={errors.role?.message}
          >
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={ROLE_OPTIONS}
                  placeholder="Выберите роль"
                />
              )}
            />
          </Form.Item>
          <Form.Item
            label="Статус"
            validateStatus={errors.status ? 'error' : ''}
            help={errors.status?.message}
          >
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  options={STATUS_OPTIONS}
                  placeholder="Выберите статус"
                />
              )}
            />
          </Form.Item>
        </>
      )}
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            Сохранить изменения
          </Button>
          <Button danger type="default" htmlType="reset" onClick={onCancel}>
            Отменить
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};
