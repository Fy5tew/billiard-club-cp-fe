import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Card,
  Form,
  Input,
  Select,
  Space,
  Typography,
  Upload,
} from 'antd';
import { useEffect, useState, type FC, type ReactNode } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { UserAvatar } from '@/components/user-avatar';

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
  formId = 'editUserForm',
  hideActions = false,
  submitText = 'Сохранить изменения',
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
  const nameValue = watch('name');
  const surnameValue = watch('surname');
  const [preview, setPreview] = useState<string | null>(null);
  const avatarSrc =
    preview || (typeof photoValue === 'string' ? photoValue : undefined);
  const displayName = [nameValue, surnameValue].filter(Boolean).join(' ');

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
      id={formId}
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(onSubmit)}
    >
      <div className={styles.layout}>
        <Card className={styles.profileCard}>
          <div className={styles.profileCardContent}>
            <div className={styles.profileIntro}>
              <UserAvatar
                src={avatarSrc}
                name={nameValue}
                surname={surnameValue}
                size={112}
                className={styles.avatar}
              />

              <div className={styles.profileMeta}>
                <Typography.Text className={styles.sectionEyebrow}>
                  {isEditingUser ? 'Карточка пользователя' : 'Профиль'}
                </Typography.Text>
                <Typography.Title level={3} className={styles.profileName}>
                  {displayName || 'Укажите имя и фамилию'}
                </Typography.Title>
                <Typography.Paragraph className={styles.profileHint}>
                  Загрузите актуальную фотографию и проверьте данные перед
                  сохранением.
                </Typography.Paragraph>
              </div>
            </div>

            <Form.Item
              label="Фото профиля"
              className={styles.photoFormItem}
              validateStatus={errors.photoUrl ? 'error' : ''}
              help={errors.photoUrl?.message as ReactNode}
            >
              <Controller
                name="photoUrl"
                control={control}
                render={({ field }) => (
                  <Space wrap size="middle">
                    <Upload
                      accept="image/*"
                      showUploadList={false}
                      beforeUpload={(file) => {
                        field.onChange(file);
                        return false;
                      }}
                    >
                      <Button type="primary" htmlType="button">
                        Выбрать фото
                      </Button>
                    </Upload>
                    <Button
                      danger
                      htmlType="button"
                      onClick={() => field.onChange(null)}
                      disabled={!photoValue}
                    >
                      Удалить фото
                    </Button>
                  </Space>
                )}
              />
            </Form.Item>
          </div>
        </Card>

        <div className={styles.sections}>
          <Card className={styles.fieldsCard}>
            <div className={styles.sectionHeader}>
              <Typography.Text className={styles.sectionEyebrow}>
                Основные данные
              </Typography.Text>
              <Typography.Title level={4} className={styles.sectionTitle}>
                Личная информация
              </Typography.Title>
              <Typography.Paragraph className={styles.sectionDescription}>
                Эти данные будут отображаться в профиле и во внутренних
                карточках пользователя.
              </Typography.Paragraph>
            </div>

            <div className={styles.fieldsGrid}>
              <Form.Item
                required
                label="Имя"
                validateStatus={errors.name ? 'error' : ''}
                help={errors.name?.message}
              >
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <Input {...field} placeholder="Введите имя" />
                  )}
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
            </div>
          </Card>

          {isEditingUser && (
            <Card className={styles.fieldsCard}>
              <div className={styles.sectionHeader}>
                <Typography.Text className={styles.sectionEyebrow}>
                  Настройки доступа
                </Typography.Text>
                <Typography.Title level={4} className={styles.sectionTitle}>
                  Роль и статус
                </Typography.Title>
                <Typography.Paragraph className={styles.sectionDescription}>
                  Эти поля доступны только при редактировании пользователя
                  администратором.
                </Typography.Paragraph>
              </div>

              <div className={styles.fieldsGrid}>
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
              </div>
            </Card>
          )}
        </div>
      </div>

      {!hideActions && (
        <Form.Item className={styles.actionsRow}>
          <Space wrap size="middle">
            <Button
              type="primary"
              htmlType="submit"
              className={styles.submitButton}
            >
              {submitText}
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
