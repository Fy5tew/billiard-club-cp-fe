import {
  CalendarOutlined,
  ClockCircleOutlined,
  FileImageOutlined,
} from '@ant-design/icons';
import { Card, Space, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { NewsContentViewer } from '@/components/news-content-viewer';
import { newsStatusToColor } from '@/utils/news-status-to-color.util';
import { newsStatusToText } from '@/utils/news-status-to-text.util';

import styles from './news-detail.styles.module.scss';
import type { NewsDetailProps } from './news-detail.types';

export const NewsDetail: FC<NewsDetailProps> = ({
  news,
  headerActions,
  showStatus = false,
  onTagClick,
}) => {
  const publishedAt = news.publishedAt
    ? dayjs(news.publishedAt).tz(dayjs.tz.guess())
    : null;
  const publishedDateText = publishedAt?.format('DD.MM.YYYY');
  const publishedTimeText = publishedAt?.format('HH:mm');

  return (
    <Card className={styles.panel}>
      <div className={styles.scrollArea}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerTop}>
              <Typography.Title level={2} className={styles.title}>
                {news.title}
              </Typography.Title>
              {(showStatus || headerActions) && (
                <div className={styles.headerSide}>
                  {showStatus && (
                    <Tag color={newsStatusToColor(news.status)}>
                      {newsStatusToText(news.status)}
                    </Tag>
                  )}
                  {headerActions && (
                    <div className={styles.actions}>{headerActions}</div>
                  )}
                </div>
              )}
            </div>
            <div className={styles.meta}>
              {publishedDateText && (
                <Space>
                  <CalendarOutlined />
                  <Typography.Text type="secondary">
                    {publishedDateText}
                  </Typography.Text>
                </Space>
              )}
              {publishedTimeText && (
                <Space>
                  <ClockCircleOutlined />
                  <Typography.Text type="secondary">
                    {publishedTimeText}
                  </Typography.Text>
                </Space>
              )}
              {news.tags.map((tag) => (
                <Tag
                  key={tag}
                  className={onTagClick ? styles.clickableTag : undefined}
                  onClick={onTagClick ? () => onTagClick(tag) : undefined}
                >
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </div>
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
        <Typography.Paragraph className={styles.summary} type="secondary">
          {news.summary}
        </Typography.Paragraph>
        <NewsContentViewer content={news.content} />
      </div>
    </Card>
  );
};
