import { Typography } from 'antd';
import type { FC } from 'react';

import styles from './booking-time-range-selector.styles.module.scss';

type BookingTimeRangeSelectorSummaryProps = {
  rangeSummary: string;
};

export const BookingTimeRangeSelectorSummary: FC<
  BookingTimeRangeSelectorSummaryProps
> = ({ rangeSummary }) => {
  return (
    <div className={styles.summary}>
      <Typography.Text strong>{rangeSummary}</Typography.Text>
      <div className={styles.legend}>
        <span className={styles.legendItem}>
          <span className={`${styles.legendMark} ${styles.legendAvailable}`} />
          Доступно
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendMark} ${styles.legendBooked}`} />
          Занято
        </span>
        <span className={styles.legendItem}>
          <span className={`${styles.legendMark} ${styles.legendSelected}`} />
          Выбрано
        </span>
      </div>
    </div>
  );
};
