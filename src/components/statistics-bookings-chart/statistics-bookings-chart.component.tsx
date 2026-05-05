import { Empty, Tooltip, Typography } from 'antd';
import type { FC } from 'react';

import type { StatisticsChartResponseBody } from '@/api/types/statistics.types';
import { statisticsChartGroupToText } from '@/utils/statistics-chart-group-to-text.util';
import {
  formatStatisticsChartAxisLabel,
  formatStatisticsChartTooltipLabel,
} from '@/utils/statistics-chart-label.util';
import { shouldShowStatisticsChartLabel } from '@/utils/statistics-chart-visible-label.util';

import styles from './statistics-bookings-chart.styles.module.scss';

type StatisticsBookingsChartProps = {
  chart: StatisticsChartResponseBody;
};

export const StatisticsBookingsChart: FC<StatisticsBookingsChartProps> = ({
  chart,
}) => {
  const max = Math.max(...chart.points.map((point) => point.value), 0);

  if (!chart.points.length || max === 0) {
    return (
      <section className={styles.card}>
        <Typography.Title level={4}>Динамика бронирований</Typography.Title>
        <div className={styles.emptyState}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Нет данных"
          />
        </div>
      </section>
    );
  }

  return (
    <section className={styles.card}>
      <Typography.Title level={4}>Динамика бронирований</Typography.Title>
      <div className={styles.chart}>
        {chart.points.map((point) => {
          const barHeight = point.value === 0 ? 0 : (point.value / max) * 100;

          return (
            <Tooltip
              key={point.label}
              overlayClassName={styles.tooltip}
              title={
                <div className={styles.tooltipContent}>
                  <span>
                    {formatStatisticsChartTooltipLabel(
                      point.label,
                      chart.groupBy,
                    )}
                  </span>
                  <strong>Бронирований: {point.value}</strong>
                </div>
              }
            >
              <div className={styles.barGroup}>
                <div className={styles.barTrack}>
                  <div
                    className={styles.bar}
                    style={{ height: `${barHeight}%` }}
                  />
                </div>
              </div>
            </Tooltip>
          );
        })}
      </div>
      <div className={styles.axisLabels}>
        {chart.points.map((point, index) => (
          <span
            key={point.label}
            className={
              shouldShowStatisticsChartLabel(
                index,
                chart.points.length,
                chart.groupBy,
              )
                ? undefined
                : styles.hiddenAxisLabel
            }
          >
            {formatStatisticsChartAxisLabel(point.label, chart.groupBy)}
          </span>
        ))}
      </div>
      <Typography.Text type="secondary">
        Группировка по {statisticsChartGroupToText(chart.groupBy)}
      </Typography.Text>
    </section>
  );
};
