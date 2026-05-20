import { ClockCircleOutlined, FileImageOutlined } from '@ant-design/icons';
import { Card, Image, Statistic, Typography } from 'antd';
import type { FC } from 'react';

import { PRICE_SYMBOL } from '@/constants/content.constants';

import styles from './billiard-table-card.styles.module.scss';
import type { BilliardTableCardProps } from './billiard-table-card.types';

const EMPTY_DESCRIPTION = 'Описание пока не добавлено';

export const BilliardTableCard: FC<BilliardTableCardProps> = ({
  table,
  onClick,
}) => {
  const coverPhoto =
    [...table.photos].sort((left, right) => left.sortOrder - right.sortOrder)[0]
      ?.photoUrl ?? null;

  const handleClick = () => {
    onClick?.(table);
  };

  return (
    <Card hoverable onClick={handleClick} className={styles.card}>
      <div className={styles.cover}>
        {coverPhoto ? (
          <Image
            className={styles.coverImage}
            src={coverPhoto}
            alt={table.title}
            preview={false}
          />
        ) : (
          <div className={styles.coverPlaceholder}>
            <FileImageOutlined className={styles.coverPlaceholderIcon} />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <Typography.Title level={4} className={styles.title}>
            {table.title}
          </Typography.Title>
        </div>

        <Typography.Paragraph
          className={styles.description}
          ellipsis={{ rows: 2 }}
        >
          {table.description || EMPTY_DESCRIPTION}
        </Typography.Paragraph>

        <div className={styles.footer}>
          <Statistic
            value={table.hourlyPrice}
            precision={0}
            styles={{ content: { fontSize: 24, fontWeight: 700 } }}
            prefix={<ClockCircleOutlined className={styles.priceIcon} />}
            suffix={
              <Typography.Text type="secondary" className={styles.priceSuffix}>
                {PRICE_SYMBOL} / час
              </Typography.Text>
            }
          />
        </div>
      </div>
    </Card>
  );
};
