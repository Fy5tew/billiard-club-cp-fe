import { Empty, Tooltip, Typography } from 'antd';
import type { FC } from 'react';

import type { StatisticsPeakHourResponseBody } from '@/api/types/statistics.types';

import styles from './statistics-peak-hours.styles.module.scss';

type StatisticsPeakHoursProps = {
  peakHours: StatisticsPeakHourResponseBody[];
};

const hours = Array.from({ length: 24 }, (_, hour) => hour);
const weekdays = [
  { value: 1, label: 'Пн' },
  { value: 2, label: 'Вт' },
  { value: 3, label: 'Ср' },
  { value: 4, label: 'Чт' },
  { value: 5, label: 'Пт' },
  { value: 6, label: 'Сб' },
  { value: 7, label: 'Вс' },
];

export const StatisticsPeakHours: FC<StatisticsPeakHoursProps> = ({
  peakHours,
}) => {
  const max = Math.max(...peakHours.map((item) => item.occupiedHours), 0);
  const byKey = new Map(
    peakHours.map((item) => [`${item.weekday}:${item.hour}`, item]),
  );

  if (!peakHours.length || max === 0) {
    return (
      <section className={styles.card}>
        <Typography.Title level={4}>Пиковые часы</Typography.Title>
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
      <Typography.Title level={4}>Пиковые часы</Typography.Title>
      <div className={styles.grid}>
        <div />
        {hours.map((hour) => (
          <div key={hour} className={styles.hour}>
            {hour}
          </div>
        ))}
        {weekdays.map((weekday) => (
          <div key={weekday.value} className={styles.row}>
            <div className={styles.weekday}>{weekday.label}</div>
            {hours.map((hour) => {
              const cell = byKey.get(`${weekday.value}:${hour}`);
              const intensity = cell ? cell.occupiedHours / max : 0;

              return (
                <Tooltip
                  key={`${weekday.value}:${hour}`}
                  overlayClassName={styles.tooltip}
                  title={
                    <div className={styles.tooltipContent}>
                      <span>
                        {weekday.label}, {hour}:00 - {hour + 1}:00
                      </span>
                      <strong>Бронирований: {cell?.bookingsCount ?? 0}</strong>
                    </div>
                  }
                >
                  <div
                    className={styles.cell}
                    style={{ opacity: 0.18 + intensity * 0.82 }}
                  />
                </Tooltip>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
};
