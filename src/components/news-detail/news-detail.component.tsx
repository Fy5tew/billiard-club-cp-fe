import { CalendarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Card, Space, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { NewsContentViewer } from '@/components/news-content-viewer';
import { PageHeader } from '@/components/page-header';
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
        <div className={styles.pageHeader}>
          <div className={styles.headerBlock}>
            <PageHeader
              eyebrow="Инфоцентр"
              title={news.title}
              subtitle={
                showStatus
                  ? 'Материал, теги и статус публикации'
                  : 'Материал, теги и время публикации'
              }
            />

            {(publishedAt || news.tags.length > 0) && (
              <div className={styles.metaRow}>
                {publishedAt && (
                  <div className={styles.metaCard}>
                    <Typography.Text className={styles.metaLabel}>
                      Публикация
                    </Typography.Text>
                    <Space size={14}>
                      <Space size={6}>
                        <CalendarOutlined />
                        <Typography.Text type="secondary">
                          {publishedDateText}
                        </Typography.Text>
                      </Space>
                      {publishedTimeText && (
                        <Space size={6}>
                          <ClockCircleOutlined />
                          <Typography.Text type="secondary">
                            {publishedTimeText}
                          </Typography.Text>
                        </Space>
                      )}
                    </Space>
                  </div>
                )}

                {!!news.tags.length && (
                  <div className={styles.tagsWrap}>
                    {news.tags.map((tag) => (
                      <Tag
                        key={tag}
                        className={[
                          styles.topicTag,
                          onTagClick ? styles.clickableTag : '',
                        ].join(' ')}
                        onClick={onTagClick ? () => onTagClick(tag) : undefined}
                      >
                        {tag}
                      </Tag>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {(showStatus || headerActions) && (
            <div className={styles.headerSide}>
              {showStatus && (
                <Tag
                  className={styles.statusTag}
                  color={newsStatusToColor(news.status)}
                >
                  {newsStatusToText(news.status)}
                </Tag>
              )}
              {headerActions && (
                <div className={styles.actions}>{headerActions}</div>
              )}
            </div>
          )}
        </div>

        <div className={styles.contentSurface}>
          {news.coverImageUrl && (
            <div className={styles.cover}>
              <img
                alt={news.title}
                className={styles.coverImage}
                src={news.coverImageUrl}
              />
            </div>
          )}

          {news.summary}

          <NewsContentViewer content={news.content} />
        </div>
      </div>
    </Card>
  );
};
