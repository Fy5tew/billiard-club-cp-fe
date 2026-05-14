import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Form, Input, Select, Space } from 'antd';
import { useEffect, useRef, useState, type FC } from 'react';
import { Controller, useForm } from 'react-hook-form';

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
  coverUpload,
  formId = 'newsForm',
  hideActions = false,
  isDisabled = false,
  isTagsLoading = false,
  submitText,
  onSubmit,
  onCancel,
}) => {
  const [isEditorExpanded, setIsEditorExpanded] = useState(false);
  const [editorHeight, setEditorHeight] = useState<number | null>(null);
  const fieldsSectionRef = useRef<HTMLDivElement | null>(null);
  const editorSectionRef = useRef<HTMLDivElement | null>(null);
  const editorErrorRef = useRef<HTMLDivElement | null>(null);
  const hasCoverUpload = Boolean(coverUpload);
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
      content: EMPTY_NEWS_CONTENT,
      ...defaultValues,
    },
    resolver: zodResolver(newsFormSchema),
  });

  const contentErrorMessage =
    typeof errors.content?.message === 'string'
      ? errors.content.message
      : undefined;

  const handleInvalidSubmit = () => {
    if (isEditorExpanded) {
      setIsEditorExpanded(false);
    }
  };

  useEffect(() => {
    const editorSectionElement = editorSectionRef.current;

    if (!editorSectionElement) {
      return;
    }

    const containerElement = editorSectionElement.closest('.ant-card-body');
    const fieldsSectionElement = fieldsSectionRef.current;
    const editorErrorElement = editorErrorRef.current;

    if (!(containerElement instanceof HTMLElement)) {
      return;
    }

    const syncEditorHeight = () => {
      const editorSectionRect = editorSectionElement.getBoundingClientRect();
      const containerRect = containerElement.getBoundingClientRect();
      const containerStyles = window.getComputedStyle(containerElement);
      const containerPaddingBottom = Number.parseFloat(
        containerStyles.paddingBottom || '0',
      );
      const borderAllowance = 2;
      const availableHeight =
        containerRect.bottom -
        containerPaddingBottom -
        editorSectionRect.top -
        borderAllowance;

      if (availableHeight > 0) {
        setEditorHeight(Math.floor(availableHeight));
      }
    };

    syncEditorHeight();

    const resizeObserver = new ResizeObserver(() => {
      syncEditorHeight();
    });

    resizeObserver.observe(containerElement);
    resizeObserver.observe(editorSectionElement);

    if (fieldsSectionElement) {
      resizeObserver.observe(fieldsSectionElement);
    }

    if (editorErrorElement) {
      resizeObserver.observe(editorErrorElement);
    }

    window.addEventListener('resize', syncEditorHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', syncEditorHeight);
    };
  }, [contentErrorMessage, hasCoverUpload, isEditorExpanded]);

  const summaryField = (
    <Form.Item
      required
      label="Краткое описание"
      validateStatus={errors.summary ? 'error' : ''}
      help={errors.summary?.message}
    >
      <Controller
        name="summary"
        control={control}
        render={({ field }) => (
          <Input.TextArea
            {...field}
            className={styles.summary}
            disabled={isDisabled}
            placeholder="Введите краткое описание"
          />
        )}
      />
    </Form.Item>
  );

  return (
    <Form
      id={formId}
      className={`${styles.form} ${isEditorExpanded ? styles.formExpanded : ''}`}
      layout="vertical"
      onFinish={handleSubmit(onSubmit, handleInvalidSubmit)}
    >
      {!hideActions && (
        <Form.Item className={styles.actions}>
          <Space>
            <Button type="primary" htmlType="submit" disabled={isDisabled}>
              {submitText}
            </Button>
            <Button danger type="default" htmlType="button" onClick={onCancel}>
              Отмена
            </Button>
          </Space>
        </Form.Item>
      )}

      <div
        ref={fieldsSectionRef}
        className={`${styles.fieldsSection} ${isEditorExpanded ? styles.fieldsSectionHidden : ''}`}
      >
        <div className={styles.headerGrid}>
          <Form.Item
            required
            label="Заголовок"
            validateStatus={errors.title ? 'error' : ''}
            help={errors.title?.message}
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

          <div className={styles.sideColumn}>
            <Form.Item
              label="Теги"
              validateStatus={errors.tags ? 'error' : ''}
              help={errors.tags?.message}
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
          </div>
        </div>

        {hasCoverUpload ? (
          <div className={styles.contentGrid}>
            <div className={styles.summaryColumn}>{summaryField}</div>
            <Form.Item label="Обложка" className={styles.coverField}>
              <div className={styles.coverUploadShell}>{coverUpload}</div>
            </Form.Item>
          </div>
        ) : (
          summaryField
        )}
      </div>

      <div
        ref={editorSectionRef}
        className={`${styles.editorSection} ${isEditorExpanded ? styles.editorSectionExpanded : ''}`}
        style={editorHeight ? { height: `${editorHeight}px` } : undefined}
      >
        <div className={styles.editorHeader}>
          <div className={styles.editorLabel}>
            <span className={styles.requiredMark}>*</span> Текст новости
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
                  contentErrorMessage ? styles.editorSurfaceError : undefined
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

        {contentErrorMessage && (
          <div ref={editorErrorRef} className={styles.editorError}>
            {contentErrorMessage}
          </div>
        )}
      </div>
    </Form>
  );
};
