import { Button, Card, Spin } from 'antd';
import type { FC } from 'react';

import { PageHeader } from '@/components/page-header';

import styles from './billiard-table-form-page.styles.module.scss';
import type { BilliardTableFormPageProps } from './billiard-table-form-page.types';

export const BilliardTableFormPage: FC<BilliardTableFormPageProps> = ({
  eyebrow = 'Столы',
  title,
  subtitle,
  formId,
  submitText,
  isSubmitDisabled = false,
  isSpinning = false,
  onCancel,
  children,
}) => (
  <div className={styles.page}>
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <div className={styles.content}>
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

        <Spin spinning={isSpinning} wrapperClassName={styles.spinWrapper}>
          <div className={styles.formWrapper}>{children}</div>
        </Spin>
      </div>
    </Card>
  </div>
);
