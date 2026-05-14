import { Card, List, Skeleton } from 'antd';
import type { FC } from 'react';

import styles from './content-skeletons.styles.module.scss';
import type {
  CardGridSkeletonProps,
  DetailPanelSkeletonProps,
  NewsDetailSkeletonProps,
  RowsSkeletonProps,
  StatisticsDashboardSkeletonProps,
} from './content-skeletons.types';

const DEFAULT_CARD_COUNT = 6;
const DEFAULT_ROW_COUNT = 5;
const DEFAULT_DETAIL_SECTION_COUNT = 3;

export const CardGridSkeleton: FC<CardGridSkeletonProps> = ({
  cardCount = DEFAULT_CARD_COUNT,
  cardHeight = 260,
  grid,
}) => {
  const skeletonItems = Array.from({ length: cardCount }, (_, index) => index);

  return (
    <List
      className={styles.cardGrid}
      grid={grid}
      dataSource={skeletonItems}
      renderItem={(item) => (
        <List.Item key={item}>
          <Card
            className={styles.cardSkeleton}
            styles={{ body: { minHeight: cardHeight } }}
          >
            <div className={styles.cardBody}>
              <Skeleton.Input active size="small" block />
              <div className={styles.cardMeta}>
                <Skeleton.Input active size="large" block />
                <Skeleton active title={false} paragraph={{ rows: 3 }} />
              </div>
              <Skeleton.Input active size="large" block />
            </div>
          </Card>
        </List.Item>
      )}
    />
  );
};

export const RowsSkeleton: FC<RowsSkeletonProps> = ({
  rowCount = DEFAULT_ROW_COUNT,
}) => {
  const skeletonItems = Array.from({ length: rowCount }, (_, index) => index);

  return (
    <div className={styles.rows}>
      {skeletonItems.map((item) => (
        <div key={item} className={styles.rowCard}>
          <Skeleton active title={{ width: '35%' }} paragraph={{ rows: 2 }} />
        </div>
      ))}
    </div>
  );
};

export const StatisticsDashboardSkeleton: FC<
  StatisticsDashboardSkeletonProps
> = ({ showTable = true }) => {
  return (
    <div className={styles.stats}>
      <div className={styles.kpiGrid}>
        {Array.from({ length: 4 }, (_, index) => (
          <Card key={index}>
            <Skeleton active paragraph={{ rows: 2 }} title={{ width: '55%' }} />
          </Card>
        ))}
      </div>
      <div className={styles.chartGrid}>
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className={styles.chartCard}>
            <Skeleton active title={{ width: '40%' }} paragraph={{ rows: 8 }} />
          </div>
        ))}
      </div>
      <div className={styles.chartCard}>
        <Skeleton active title={{ width: '30%' }} paragraph={{ rows: 6 }} />
      </div>
      {showTable && (
        <div className={styles.chartCard}>
          <Skeleton active title={{ width: '35%' }} paragraph={{ rows: 7 }} />
        </div>
      )}
    </div>
  );
};

export const DetailPanelSkeleton: FC<DetailPanelSkeletonProps> = ({
  sectionCount = DEFAULT_DETAIL_SECTION_COUNT,
}) => {
  const skeletonItems = Array.from(
    { length: sectionCount },
    (_, index) => index,
  );

  return (
    <div className={styles.detailPanel}>
      {skeletonItems.map((item) => (
        <div key={item} className={styles.detailSection}>
          <div className={styles.detailHeader}>
            <Skeleton.Input active size="small" style={{ width: 180 }} />
          </div>
          <Skeleton active paragraph={{ rows: 4 }} />
        </div>
      ))}
    </div>
  );
};

export const NewsDetailSkeleton: FC<NewsDetailSkeletonProps> = ({
  showStatus = false,
}) => {
  return (
    <Card className={styles.newsDetailCard}>
      <div className={styles.newsDetailBody}>
        <div className={styles.newsDetailHeader}>
          <div className={styles.newsDetailHeaderMain}>
            <Skeleton.Input active block className={styles.newsTitleSkeleton} />
            <div className={styles.newsMetaRow}>
              <Skeleton.Input active size="small" style={{ width: 120 }} />
              <Skeleton.Input active size="small" style={{ width: 90 }} />
              <Skeleton.Input active size="small" style={{ width: 84 }} />
              <Skeleton.Input active size="small" style={{ width: 72 }} />
            </div>
          </div>

          {showStatus && (
            <div className={styles.newsDetailHeaderSide}>
              <Skeleton.Button active size="small" />
              <Skeleton.Button active size="default" />
            </div>
          )}
        </div>

        <div className={styles.newsCoverSkeleton}>
          <Skeleton.Input
            active
            block
            className={styles.newsCoverSkeletonInput}
          />
        </div>

        <div className={styles.newsSummarySkeleton}>
          <Skeleton active title={false} paragraph={{ rows: 2 }} />
        </div>

        <div className={styles.newsContentSkeleton}>
          <div className={styles.detailSection}>
            <div className={styles.detailHeader}>
              <Skeleton.Input active size="small" style={{ width: 200 }} />
            </div>
            <Skeleton active paragraph={{ rows: 4 }} />
          </div>
          <div className={styles.detailSection}>
            <div className={styles.detailHeader}>
              <Skeleton.Input active size="small" style={{ width: 160 }} />
            </div>
            <Skeleton active paragraph={{ rows: 7 }} />
          </div>
        </div>
      </div>
    </Card>
  );
};
