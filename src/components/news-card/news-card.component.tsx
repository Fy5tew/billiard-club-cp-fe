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
            </div>
          )}
        </div>
        <div className={styles.body}>
          <div className={styles.topRow}>
            <Space wrap className={styles.tags}>
              {showStatus && (
                <Tag
                  className={styles.statusTag}
                  color={newsStatusToColor(news.status)}
                >
                  {newsStatusToText(news.status)}
                </Tag>
              )}
              {news.tags.map((tag) => (
                <Tag key={tag} className={styles.topicTag}>
                  {tag}
                </Tag>
              ))}
            </Space>
          </div>

          <Typography.Title level={4} className={styles.title}>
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
            <div className={styles.metaCard}>
              <Typography.Text className={styles.metaLabel}>
                Публикация
              </Typography.Text>
              <Space size={14}>
                <Space size={6}>
                  <CalendarOutlined />
                  <Typography.Text type="secondary">
                    {publishedAtDateText}
                  </Typography.Text>
                </Space>
                {publishedAtTimeText && (
                  <Space size={6}>
                    <ClockCircleOutlined />
                    <Typography.Text type="secondary">
                      {publishedAtTimeText}
                    </Typography.Text>
                  </Space>
                )}
              </Space>
            </div>
          </div>

          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </Card>
  );
};
