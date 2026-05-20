import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Typography,
} from 'antd';
import { useEffect, useRef, useState, type FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

import type { BilliardTablePhotoId } from '@/api/types/billiard-tables.types';
import { BilliardTablePhotosEditor } from '@/components/billiard-table-photos-editor';
import {
  DEFAULT_BILLIARD_TABLE_STATUS,
  MIN_HOURLY_PRICE,
} from '@/constants/billiard-tables.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';

import styles from './billiard-table-form.styles.module.scss';
import {
  BilliardTableFormMode,
  type BilliardTableFormProps,
  type BilliardTablePhotoDraftItem,
} from './billiard-table-form.types';
import {
  billiardTableSchema,
  type BilliardTableInputSchema,
  type BilliardTableSchema,
} from './billiard-table-form.validation';
import { STATUS_OPTIONS, TYPE_OPTIONS } from './billiard-table-from.constants';

const createExistingPhotoDrafts = (
  photoItems: NonNullable<BilliardTableFormProps['defaultPhotos']>,
): BilliardTablePhotoDraftItem[] =>
  photoItems.map((photo) => ({
    kind: 'existing',
    key: `existing-${photo.id}`,
    photoId: photo.id,
    photoUrl: photo.photoUrl,
    photoFilename: photo.photoFilename,
  }));

const movePhotoItems = (
  photoItems: BilliardTablePhotoDraftItem[],
  itemKey: string,
  targetIndexOffset: number,
) => {
  const currentIndex = photoItems.findIndex((item) => item.key === itemKey);
  const nextIndex = currentIndex + targetIndexOffset;

  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= photoItems.length) {
    return photoItems;
  }

  const nextPhotoItems = [...photoItems];
  const [movedPhotoItem] = nextPhotoItems.splice(currentIndex, 1);

  nextPhotoItems.splice(nextIndex, 0, movedPhotoItem);

  return nextPhotoItems;
};

export const BilliardTableForm: FC<BilliardTableFormProps> = ({
  mode,
  defaultValues,
  defaultPhotos = [],
  formId = 'billiardTableForm',
  hideActions = false,
  submitText,
  onSubmit,
  onCancel,
  isDisabled = false,
}) => {
  const isCreating = mode === BilliardTableFormMode.Create;
  const isEditingStatus = mode === BilliardTableFormMode.EditStatus;
  const isFormDisabled = isDisabled || mode === BilliardTableFormMode.Disabled;
  const shouldShowPhotosSection =
    mode === BilliardTableFormMode.Create ||
    mode === BilliardTableFormMode.Edit;

  const photoKeyCounterRef = useRef(0);
  const photoItemsRef = useRef<BilliardTablePhotoDraftItem[]>([]);
  const [photoItems, setPhotoItems] = useState<BilliardTablePhotoDraftItem[]>(
    () => createExistingPhotoDrafts(defaultPhotos),
  );
  const [deletedPhotoIds, setDeletedPhotoIds] = useState<
    BilliardTablePhotoId[]
  >([]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<BilliardTableInputSchema, any, BilliardTableSchema>({
    defaultValues: {
      title: '',
      description: '',
      status: DEFAULT_BILLIARD_TABLE_STATUS,
      hourlyPrice: MIN_HOURLY_PRICE,
      ...defaultValues,
    },
    resolver: zodResolver(billiardTableSchema),
  });

  useEffect(() => {
    photoItemsRef.current = photoItems;
  }, [photoItems]);

  useEffect(
    () => () => {
      photoItemsRef.current.forEach((item) => {
        if (item.kind === 'new') {
          URL.revokeObjectURL(item.photoUrl);
        }
      });
    },
    [],
  );

  const handleUploadPhotos = (files: File[]) => {
    const nextItems = files.map((file) => ({
      kind: 'new' as const,
      key: `new-${photoKeyCounterRef.current++}`,
      file,
      photoUrl: URL.createObjectURL(file),
      photoFilename: file.name,
    }));

    setPhotoItems((currentValue) => [...currentValue, ...nextItems]);
  };

  const handleDeletePhoto = (itemKey: string) => {
    const itemToDelete = photoItemsRef.current.find(
      (item) => item.key === itemKey,
    );

    if (!itemToDelete) {
      return;
    }

    if (itemToDelete.kind === 'existing') {
      setDeletedPhotoIds((currentDeletedIds) =>
        currentDeletedIds.includes(itemToDelete.photoId)
          ? currentDeletedIds
          : [...currentDeletedIds, itemToDelete.photoId],
      );
    } else {
      URL.revokeObjectURL(itemToDelete.photoUrl);
    }

    setPhotoItems((currentValue) =>
      currentValue.filter((item) => item.key !== itemKey),
    );
  };

  const handleMoveBackward = (itemKey: string) => {
    setPhotoItems((currentValue) => movePhotoItems(currentValue, itemKey, -1));
  };

  const handleMoveForward = (itemKey: string) => {
    setPhotoItems((currentValue) => movePhotoItems(currentValue, itemKey, 1));
  };

  const titleErrorMessage =
    typeof errors.title?.message === 'string' ? errors.title.message : ' ';
  const descriptionErrorMessage =
    typeof errors.description?.message === 'string'
      ? errors.description.message
      : ' ';
  const hourlyPriceErrorMessage =
    typeof errors.hourlyPrice?.message === 'string'
      ? errors.hourlyPrice.message
      : ' ';
  const typeErrorMessage =
    typeof errors.type?.message === 'string' ? errors.type.message : ' ';
  const statusErrorMessage =
    typeof errors.status?.message === 'string'
      ? errors.status.message
      : isCreating
        ? 'Статус стола можно изменить после создания'
        : ' ';

  const handleFinish = async (values: BilliardTableSchema) => {
    await onSubmit({
      values,
      photoItems,
      deletedPhotoIds,
    });
  };

  return (
    <Form
      id={formId}
      className={styles.form}
      layout="vertical"
      onFinish={handleSubmit(handleFinish)}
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
              Укажите название и описание, которые будут видны на странице стола
              и в каталоге.
            </Typography.Paragraph>
          </div>

          <Form.Item
            required
            label="Название"
            validateStatus={errors.title ? 'error' : ''}
            help={titleErrorMessage}
          >
            <Controller
              name="title"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="Введите название стола"
                  disabled={isFormDisabled || isEditingStatus}
                />
              )}
            />
          </Form.Item>

          <Form.Item
            className={styles.lastField}
            label="Описание"
            validateStatus={errors.description ? 'error' : ''}
            help={descriptionErrorMessage}
          >
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Input.TextArea
                  {...field}
                  placeholder="Введите описание стола"
                  disabled={isFormDisabled || isEditingStatus}
                  className={styles.largeTextarea}
                />
              )}
            />
          </Form.Item>
        </Card>

        <Card className={styles.fieldsCard}>
          <div className={styles.sectionHeader}>
            <Typography.Text className={styles.sectionEyebrow}>
              Параметры
            </Typography.Text>
            <Typography.Title level={4} className={styles.sectionTitle}>
              Тип, стоимость и статус
            </Typography.Title>
            <Typography.Paragraph className={styles.sectionDescription}>
              Настройте основные параметры стола и управляйте его доступностью.
            </Typography.Paragraph>
          </div>

          <div className={styles.primaryFieldsGrid}>
            <Form.Item
              required
              label="Стоимость часа"
              validateStatus={errors.hourlyPrice ? 'error' : ''}
              help={hourlyPriceErrorMessage}
            >
              <Controller
                name="hourlyPrice"
                control={control}
                render={({ field }) => (
                  <InputNumber
                    {...field}
                    min={MIN_HOURLY_PRICE}
                    suffix={PRICE_SYMBOL}
                    className={styles.fullWidth}
                    disabled={isFormDisabled || isEditingStatus}
                    placeholder="Введите стоимость часа"
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              label="Тип стола"
              validateStatus={errors.type ? 'error' : ''}
              help={typeErrorMessage}
            >
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={TYPE_OPTIONS}
                    disabled={isFormDisabled || isEditingStatus}
                    placeholder="Выберите тип стола"
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              required
              className={styles.lastField}
              label="Статус стола"
              validateStatus={errors.status ? 'error' : ''}
              help={statusErrorMessage}
            >
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={STATUS_OPTIONS}
                    disabled={isFormDisabled || isCreating}
                    placeholder="Выберите статус стола"
                  />
                )}
              />
            </Form.Item>
          </div>
        </Card>

        {shouldShowPhotosSection && (
          <Card className={styles.fieldsCard}>
            <div className={styles.sectionHeader}>
              <Typography.Text className={styles.sectionEyebrow}>
                Оформление
              </Typography.Text>
              <Typography.Title level={4} className={styles.sectionTitle}>
                Фотографии стола
              </Typography.Title>
              <Typography.Paragraph className={styles.sectionDescription}>
                Добавьте фотографии и при необходимости измените их порядок
                перед сохранением.
              </Typography.Paragraph>
            </div>

            <BilliardTablePhotosEditor
              items={photoItems}
              isDisabled={isFormDisabled}
              onUpload={handleUploadPhotos}
              onDelete={handleDeletePhoto}
              onMoveBackward={handleMoveBackward}
              onMoveForward={handleMoveForward}
            />
          </Card>
        )}
      </div>

      {!hideActions && (
        <Form.Item className={styles.actionsRow}>
          <Space wrap size="middle">
            <Button
              type="primary"
              htmlType="submit"
              className={styles.submitButton}
              disabled={isFormDisabled}
            >
              {submitText}
            </Button>
            <Button
              danger
              type="default"
              htmlType="button"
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
