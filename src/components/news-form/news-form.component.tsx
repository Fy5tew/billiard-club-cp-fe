import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Card, Form, Input, Select, Space, Typography } from 'antd';
import { useEffect, useState, type FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { NewsCoverUpload } from '@/components/news-cover-upload';
import { EMPTY_NEWS_CONTENT, NewsEditor } from '@/components/news-editor';

import styles from './news-form.styles.module.scss';
import type { NewsFormProps } from './news-form.types';
import {
  newsFormSchema,
  type NewsFormInputSchema,
  type NewsFormSchema,
} from './news-form.validation';

export const NewsForm: FC<NewsFormProps> = ({
  availableTags = [],
  defaultValues,
  formId = 'newsForm',
  hideActions = false,
  isDisabled = false,
  isTagsLoading = false,
  onEditorExpandedChange,
  submitText,
  onSubmit,
  onCancel,
}) => {
  const [isEditorExpanded, setIsEditorExpanded] = useState(false);
  const tagOptions = availableTags.map((tag) => ({
    value: tag,
    label: tag,
  }));

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<NewsFormInputSchema, any, NewsFormSchema>({
    defaultValues: {
      title: '',
      summary: '',
      tags: [],
      coverImage: null,
      content: EMPTY_NEWS_CONTENT,
      ...defaultValues,
    },
    resolver: zodResolver(newsFormSchema),
  });

  const contentErrorMessage =
    typeof errors.content?.message === 'string'
      ? errors.content.message
      : undefined;
  const titleErrorMessage =
    typeof errors.title?.message === 'string' ? errors.title.message : ' ';
  const summaryErrorMessage =
    typeof errors.summary?.message === 'string' ? errors.summary.message : ' ';
  const tagsErrorMessage =
    typeof errors.tags?.message === 'string' ? errors.tags.message : ' ';
  const coverImageErrorMessage =
    typeof errors.coverImage?.message === 'string'
      ? errors.coverImage.message
      : ' ';

  const handleInvalidSubmit = () => {
    if (isEditorExpanded) {
      setIsEditorExpanded(false);
    }
  };

  useEffect(() => {
    onEditorExpandedChange?.(isEditorExpanded);

    return () => {
      onEditorExpandedChange?.(false);
    };
  }, [isEditorExpanded, onEditorExpandedChange]);

  return (
    <div
      className={`${styles.formShell} ${isEditorExpanded ? styles.formShellExpanded : ''}`}
    >
      <Form
        id={formId}
        className={`${styles.form} ${isEditorExpanded ? styles.formExpanded : ''}`}
        layout="vertical"
        onFinish={handleSubmit(onSubmit, handleInvalidSubmit)}
      >
        <div
          className={`${styles.sections} ${isEditorExpanded ? styles.sectionsHidden : ''}`}
        >
          <Card className={styles.fieldsCard}>
            <div className={styles.sectionHeader}>
              <Typography.Text className={styles.sectionEyebrow}>
                Основное
              </Typography.Text>
              <Typography.Title level={4} className={styles.sectionTitle}>
                Базовая информация
              </Typography.Title>
              <Typography.Paragraph className={styles.sectionDescription}>
                Задайте заголовок и краткое описание, которые читатели увидят в
                ленте и на странице новости.
              </Typography.Paragraph>
            </div>

            <Form.Item
              required
              label="Заголовок"
              validateStatus={errors.title ? 'error' : ''}
              help={titleErrorMessage}
            >
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    disabled={isDisabled}
                    placeholder="Введите заголовок новости"
                  />
                )}
              />
            </Form.Item>

            <Form.Item
              className={styles.lastField}
              required
              label="Краткое описание"
              validateStatus={errors.summary ? 'error' : ''}
              help={summaryErrorMessage}
            >
              <Controller
                name="summary"
                control={control}
                render={({ field }) => (
                  <Input.TextArea
                    {...field}
                    className={styles.largeTextarea}
                    disabled={isDisabled}
                    placeholder="Введите краткое описание"
                  />
                )}
              />
            </Form.Item>
          </Card>

          <Card className={styles.fieldsCard}>
            <div className={styles.sectionHeader}>
              <Typography.Text className={styles.sectionEyebrow}>
                Оформление
              </Typography.Text>
              <Typography.Title level={4} className={styles.sectionTitle}>
                Теги и обложка
              </Typography.Title>
              <Typography.Paragraph className={styles.sectionDescription}>
                Добавьте теги для навигации и подготовьте обложку. Файл будет
                отправлен только после сохранения всей формы.
              </Typography.Paragraph>
            </div>

            <div className={styles.secondaryGrid}>
              <Form.Item
                label="Теги"
                validateStatus={errors.tags ? 'error' : ''}
                help={tagsErrorMessage}
              >
                <Controller
                  name="tags"
                  control={control}
                  render={({ field }) => (
                    <Select
                      {...field}
                      mode="tags"
                      maxTagCount={2}
                      loading={isTagsLoading}
                      options={tagOptions}
                      className={styles.fullWidth}
                      disabled={isDisabled}
                      placeholder="Добавьте теги"
                    />
                  )}
                />
              </Form.Item>

              <Form.Item
                className={styles.lastField}
                label="Обложка"
                validateStatus={errors.coverImage ? 'error' : ''}
                help={coverImageErrorMessage}
              >
                <Controller
                  name="coverImage"
                  control={control}
                  render={({ field }) => (
                    <NewsCoverUpload
                      value={field.value ?? null}
                      isDisabled={isDisabled}
                      onChange={field.onChange}
                      onDelete={() => field.onChange(null)}
                    />
                  )}
                />
              </Form.Item>
            </div>
          </Card>
        </div>

        <div
          className={`${styles.editorCardShell} ${isEditorExpanded ? styles.editorCardShellExpanded : ''}`}
        >
          <Card
            className={`${styles.editorCard} ${isEditorExpanded ? styles.editorCardExpanded : ''}`}
          >
            <div
              className={`${styles.editorSection} ${isEditorExpanded ? styles.editorSectionExpanded : ''}`}
            >
              <div className={styles.editorHeader}>
                <div className={styles.sectionHeader}>
                  <Typography.Text className={styles.sectionEyebrow}>
                    Контент
                  </Typography.Text>
                  <Typography.Title level={4} className={styles.sectionTitle}>
                    <span className={styles.requiredMark}>*</span>
                    Текст новости
                  </Typography.Title>
                  <Typography.Paragraph className={styles.sectionDescription}>
                    Сохраните структуру материала и используйте разворачивание
                    редактора, когда нужно больше места.
                  </Typography.Paragraph>
                </div>
              </div>

              <div
                className={`${styles.editorControl} ${isEditorExpanded ? styles.editorControlExpanded : ''}`}
              >
                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <NewsEditor
                      value={field.value ?? EMPTY_NEWS_CONTENT}
                      className={
                        contentErrorMessage
                          ? styles.editorSurfaceError
                          : undefined
                      }
                      isDisabled={isDisabled}
                      isExpanded={isEditorExpanded}
                      onChange={field.onChange}
                      onToggleExpand={() =>
                        setIsEditorExpanded((currentValue) => !currentValue)
                      }
                    />
                  )}
                />
              </div>

              <div
                className={`${styles.editorError} ${contentErrorMessage ? '' : styles.editorErrorHidden}`}
              >
                {contentErrorMessage ?? ' '}
              </div>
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
                disabled={isDisabled}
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
    </div>
  );
};
