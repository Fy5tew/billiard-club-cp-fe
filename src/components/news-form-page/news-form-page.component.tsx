import { Button, Card, Spin } from 'antd';
import type { FC } from 'react';

import { PageHeader } from '@/components/page-header';

import styles from './news-form-page.styles.module.scss';
import type { NewsFormPageProps } from './news-form-page.types';

export const NewsFormPage: FC<NewsFormPageProps> = ({
  eyebrow = 'Новости',
  title,
  subtitle,
  formId,
  submitText,
  isEditorExpanded = false,
  isSubmitDisabled = false,
  isSpinning = false,
  onCancel,
  children,
}) => (
  <div className={styles.page}>
    <Card
      className={styles.panel}
      classNames={{
        body: `${styles.panelBody} ${isEditorExpanded ? styles.panelBodyExpanded : ''}`,
      }}
    >
      <div
        className={`${styles.content} ${isEditorExpanded ? styles.contentExpanded : ''}`}
      >
        <PageHeader
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          actions={
            <>
              <Button
                danger
                type="default"
                htmlType="button"
                onClick={onCancel}
                className={styles.cancelButton}
              >
                Отменить
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                form={formId}
                disabled={isSubmitDisabled}
                className={styles.submitButton}
              >
                {submitText}
              </Button>
            </>
          }
        />

        <Spin
          spinning={isSpinning}
          wrapperClassName={`${styles.spinWrapper} ${isEditorExpanded ? styles.spinWrapperExpanded : ''}`}
        >
          <div
            className={`${styles.formWrapper} ${isEditorExpanded ? styles.formWrapperExpanded : ''}`}
          >
            {children}
          </div>
        </Spin>
      </div>
    </Card>
  </div>
);
