import { ClockCircleOutlined } from '@ant-design/icons';
import { Card, Tag, Typography, Space, Statistic, Divider } from 'antd';
import type { FC } from 'react';

import { PRICE_SYMBOL } from '@/constants/content.constants';
import { billiardTableStatusToColor } from '@/utils/billiard-table-status-to-color.util';
import { billiardTableStatusToIcon } from '@/utils/billiard-table-status-to-icon.util';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';

import type { BilliardTableCardProps } from './billiard-table-card.types';

export const BilliardTableCard: FC<BilliardTableCardProps> = ({
  table,
  onClick,
}) => {
  const { title, description, hourlyPrice, type, status } = table;

  const handleClick = () => {
    onClick?.(table);
  };

  return (
    <Card
      hoverable
      onClick={handleClick}
      style={{ width: '100%' }}
      title={
        <Space>
          <Tag color="blue">{billiardTableTypeToText(type)}</Tag>
        </Space>
      }
      extra={
        <Tag
          icon={billiardTableStatusToIcon(status)}
          color={billiardTableStatusToColor(status)}
        >
          {billiardTableStatusToText(status)}
        </Tag>
      }
    >
      <Typography.Title level={4} ellipsis={{ rows: 1 }}>
        {title}
      </Typography.Title>
      <Typography.Paragraph
        type="secondary"
        ellipsis={{ rows: 2 }}
        style={{ lineHeight: '1.5em', height: 'calc(1.5em * 2)' }}
      >
        {description || 'Нет описания'}
      </Typography.Paragraph>
      <Divider style={{ margin: '12px 0' }} />
      <Statistic
        value={hourlyPrice}
        precision={0}
        styles={{ content: { fontSize: 24, fontWeight: 'bold' } }}
        prefix={<ClockCircleOutlined style={{ fontSize: 16 }} />}
        suffix={
          <Typography.Text type="secondary" style={{ fontSize: 14 }}>
            {PRICE_SYMBOL} / час
          </Typography.Text>
        }
      />
    </Card>
  );
};
