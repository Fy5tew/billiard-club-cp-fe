import { Empty, Flex, List, Typography } from 'antd';
import type { FC } from 'react';

import { CardGridSkeleton } from '@/components/content-skeletons';
import { NewsCard } from '@/components/news-card';

import styles from './news-list.styles.module.scss';
import type { NewsListProps } from './news-list.types';

export const NewsList: FC<NewsListProps> = ({
  news,
  emptyText,
  isLoading = false,
  showStatus = false,
  renderActions,
  onNewsClick,
}) => {
  if (isLoading) {
    return (
      <CardGridSkeleton
        cardCount={6}
        cardHeight={360}
        grid={{ gutter: 16, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
      />
    );
  }

  if (!news.length) {
    return (
      <Flex align="center" justify="center" className={styles.emptyState}>
        <Empty
          description={
            <Typography.Text type="secondary">{emptyText}</Typography.Text>
          }
        />
      </Flex>
    );
  }

  return (
    <div className={styles.listWrap}>
      <List
        grid={{ gutter: 16, xs: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
        dataSource={news}
        renderItem={(item) => (
          <List.Item>
            <NewsCard
              news={item}
              showStatus={showStatus}
              actions={renderActions?.(item)}
              onClick={onNewsClick}
            />
          </List.Item>
        )}
      />
    </div>
  );
};
