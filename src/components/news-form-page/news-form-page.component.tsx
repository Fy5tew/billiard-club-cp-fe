import { Button, Card, Spin, Typography } from 'antd';
import type { FC } from 'react';

import styles from './news-form-page.styles.module.scss';
import type { NewsFormPageProps } from './news-form-page.types';

export const NewsFormPage: FC<NewsFormPageProps> = ({
  title,
  formId,
  submitText,
  isSubmitDisabled = false,
  isSpinning = false,
  onCancel,
  children,
}) => (
  <div className={styles.page}>
    <Card className={styles.panel}>
      <div className={styles.header}>
        <Typography.Title level={2} className={styles.title}>
          {title}
        </Typography.Title>
        <div className={styles.actions}>
          <Button danger htmlType="button" onClick={onCancel}>
            Отмена
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            form={formId}
            disabled={isSubmitDisabled}
          >
            {submitText}
          </Button>
        </div>
      </div>
      <Spin spinning={isSpinning} wrapperClassName={styles.spinWrapper}>
        {children}
      </Spin>
    </Card>
  </div>
);
