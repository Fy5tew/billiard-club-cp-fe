import { Typography } from 'antd';
import type { FC } from 'react';

import styles from './page-header.styles.module.scss';
import type { PageHeaderProps } from './page-header.types';

const joinClassNames = (...classNames: Array<string | false | undefined>) =>
  classNames.filter(Boolean).join(' ');

export const PageHeader: FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  actions,
  align = 'start',
  compact = false,
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={joinClassNames(
        styles.header,
        compact && styles.headerCompact,
        isCentered && styles.headerCentered,
      )}
    >
      <div
        className={joinClassNames(
          styles.content,
          isCentered && styles.contentCentered,
        )}
      >
        <Typography.Text className={styles.eyebrow}>{eyebrow}</Typography.Text>
        <Typography.Title level={2} className={styles.title}>
          {title}
        </Typography.Title>
        {subtitle && (
          <Typography.Paragraph className={styles.subtitle}>
            {subtitle}
          </Typography.Paragraph>
        )}
      </div>

      {actions && (
        <div
          className={joinClassNames(
            styles.actions,
            isCentered && styles.actionsCentered,
          )}
        >
          {actions}
        </div>
      )}
    </div>
  );
};
