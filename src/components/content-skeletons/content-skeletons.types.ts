import type { ListProps } from 'antd';

export type CardGridSkeletonProps = {
  cardCount?: number;
  cardHeight?: number;
  grid: ListProps<unknown>['grid'];
};

export type RowsSkeletonProps = {
  rowCount?: number;
};

export type StatisticsDashboardSkeletonProps = {
  showTable?: boolean;
};

export type DetailPanelSkeletonProps = {
  sectionCount?: number;
};

export type NewsDetailSkeletonProps = {
  showStatus?: boolean;
};
