import {
  CalendarOutlined,
  ClockCircleOutlined,
  FileImageOutlined,
} from '@ant-design/icons';
import { Card, Space, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { newsStatusToColor } from '@/utils/news-status-to-color.util';
import { newsStatusToText } from '@/utils/news-status-to-text.util';

import styles from './news-card.styles.module.scss';
import type { NewsCardProps } from './news-card.types';

export const NewsCard: FC<NewsCardProps> = ({
  news,
  actions,
  showStatus = false,
  onClick,
}) => {
  const publishedAtDateText = news.publishedAt
    ? dayjs(news.publishedAt).tz(dayjs.tz.guess()).format('DD.MM.YYYY')
    : 'Не опубликована';
  const publishedAtTimeText = news.publishedAt
    ? dayjs(news.publishedAt).tz(dayjs.tz.guess()).format('HH:mm')
    : '';

  const handleClick = () => {
    onClick?.(news);
  };

  return (
    <Card hoverable={!!onClick} className={styles.card} onClick={handleClick}>
      <div className={styles.layout}>
        <div className={styles.cover}>
          {news.coverImageUrl ? (
            <img
              alt={news.title}
              className={styles.coverImage}
              src={news.coverImageUrl}
            />
          ) : (
            <div className={styles.coverPlaceholder}>
              <FileImageOutlined className={styles.coverPlaceholderIcon} />
              <Typography.Text type="secondary">
                Обложка не добавлена
              </Typography.Text>
            </div>
          )}
        </div>
        <div className={styles.body}>
          <Space wrap>
            {showStatus && (
              <Tag color={newsStatusToColor(news.status)}>
                {newsStatusToText(news.status)}
              </Tag>
            )}
            {news.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </Space>
          <Typography.Title level={4} className={styles.title} ellipsis>
            {news.title}
          </Typography.Title>
          <Typography.Paragraph
            className={styles.summary}
            type="secondary"
            ellipsis={{ rows: 3 }}
          >
            {news.summary}
          </Typography.Paragraph>
          <div className={styles.footer}>
            <Space size={16}>
              <Space>
                <CalendarOutlined />
                <Typography.Text type="secondary">
                  {publishedAtDateText}
                </Typography.Text>
              </Space>
              {publishedAtTimeText && (
                <Space>
                  <ClockCircleOutlined />
                  <Typography.Text type="secondary">
                    {publishedAtTimeText}
                  </Typography.Text>
                </Space>
              )}
            </Space>
          </div>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </Card>
  );
};
