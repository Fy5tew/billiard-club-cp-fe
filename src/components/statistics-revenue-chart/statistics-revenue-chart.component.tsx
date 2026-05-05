import { Empty, Tooltip, Typography } from 'antd';
import type { FC } from 'react';

import type { StatisticsChartResponseBody } from '@/api/types/statistics.types';
import { formatStatisticsMoney } from '@/utils/format-statistics-money.util';
import { statisticsChartGroupToText } from '@/utils/statistics-chart-group-to-text.util';
import {
  formatStatisticsChartAxisLabel,
  formatStatisticsChartTooltipLabel,
} from '@/utils/statistics-chart-label.util';
import { shouldShowStatisticsChartLabel } from '@/utils/statistics-chart-visible-label.util';

import styles from './statistics-revenue-chart.styles.module.scss';

type StatisticsRevenueChartProps = {
  chart: StatisticsChartResponseBody;
};

const WIDTH = 640;
const HEIGHT = 220;
const HORIZONTAL_PADDING = 28;

export const StatisticsRevenueChart: FC<StatisticsRevenueChartProps> = ({
  chart,
}) => {
  const max = Math.max(...chart.points.map((point) => point.value), 0);

  if (!chart.points.length || max === 0) {
    return (
      <section className={styles.card}>
        <Typography.Title level={4}>Динамика выручки</Typography.Title>
        <div className={styles.emptyState}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Нет данных"
          />
        </div>
      </section>
    );
  }

  const xStep =
    chart.points.length > 1
      ? (WIDTH - HORIZONTAL_PADDING * 2) / (chart.points.length - 1)
      : 0;

  const coordinates = chart.points.map((point, index) => {
    const x = HORIZONTAL_PADDING + index * xStep;
    const y = HEIGHT - (point.value / max) * HEIGHT;

    return { ...point, x, y };
  });

  const linePath = coordinates
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');
  const areaPath = `${linePath} L ${
    coordinates.at(-1)?.x ?? HORIZONTAL_PADDING
  } ${HEIGHT} L ${HORIZONTAL_PADDING} ${HEIGHT} Z`;

  return (
    <section className={styles.card}>
      <Typography.Title level={4}>Динамика выручки</Typography.Title>
      <div className={styles.chart}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img">
          <path d={areaPath} className={styles.area} />
          <path d={linePath} className={styles.line} />
          {coordinates.map((point) => (
            <Tooltip
              key={point.label}
              overlayClassName={styles.tooltip}
              placement="top"
              title={
                <div className={styles.tooltipContent}>
                  <span>
                    {formatStatisticsChartTooltipLabel(
                      point.label,
                      chart.groupBy,
                    )}
                  </span>
                  <strong>{formatStatisticsMoney(point.value)}</strong>
                </div>
              }
            >
              <circle
                cx={point.x}
                cy={point.y}
                r="5"
                className={styles.point}
              />
            </Tooltip>
          ))}
        </svg>
      </div>
      <div className={styles.axisLabels}>
        {coordinates.map((point, index) => (
          <span
            key={point.label}
            style={{ left: `${(point.x / WIDTH) * 100}%` }}
            className={
              shouldShowStatisticsChartLabel(
                index,
                coordinates.length,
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
