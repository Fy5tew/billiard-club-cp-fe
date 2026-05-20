import { CalendarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Card, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { BookingStatus } from '@/api/types/booking.types';
import { UserAvatar } from '@/components/user-avatar';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import styles from './booking-card.styles.module.scss';
import type { BookingCardProps } from './booking-card.types';

export const BookingCard: FC<BookingCardProps> = ({ booking, onClick }) => {
  const { user, billiardTable, startTime, endTime, totalCost } = booking;

  const isOutdated = isOutdatedBooking(booking);
  const status = isOutdated ? BookingStatus.Outdated : booking.status;

  const handleClick = () => {
    onClick?.(booking);
  };

  const start = dayjs(startTime).utc();
  const end = dayjs(endTime).utc();
  const durationInHours = end.diff(start, 'hour', true);

  return (
    <Card hoverable className={styles.card} onClick={handleClick}>
      <div className={styles.topRow}>
        <div className={styles.dateBlock}>
          <Typography.Title level={5} className={styles.dateText}>
            <CalendarOutlined /> {start.format('DD.MM.YYYY')}
          </Typography.Title>
          <Typography.Title level={4} className={styles.tableTitle}>
            {billiardTable?.title || 'Стол не найден'}
          </Typography.Title>
        </div>
        {isOutdated && (
          <Tag
            className={styles.statusTag}
            color={bookingStatusToColor(status)}
          >
            {bookingStatusToText(status)}
          </Tag>
        )}
      </div>

      <div className={styles.userBlock}>
        <UserAvatar
          src={user?.photoUrl}
          name={user?.name}
          surname={user?.surname}
          size={56}
          className={styles.avatar}
        />
        <div className={styles.userMeta}>
          <Typography.Text strong className={styles.userName}>
            {user ? `${user.name} ${user.surname}` : 'Удаленный пользователь'}
          </Typography.Text>
          <Typography.Text type="secondary">{user?.email}</Typography.Text>
        </div>
      </div>

      <div className={styles.facts}>
        <div className={styles.factCard}>
          <Typography.Text className={styles.factLabel}>Начало</Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            {start.format('HH:mm')}
          </Typography.Text>
        </div>
        <div className={styles.factCard}>
          <Typography.Text className={styles.factLabel}>
            Окончание
          </Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            {end.format('HH:mm')}
          </Typography.Text>
        </div>
        <div className={styles.factCard}>
          <Typography.Text className={styles.factLabel}>
            Длительность
          </Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            <ClockCircleOutlined /> {durationInHours.toFixed(1)} ч.
          </Typography.Text>
        </div>
      </div>

      <div className={styles.bottomRow}>
        <div className={styles.costCard}>
          <Typography.Text className={styles.costLabel}>
            Итоговая стоимость
          </Typography.Text>
          <div className={styles.costValue}>
            <span className={styles.costNumber}>
              {Number(totalCost).toFixed(2)}
            </span>
            <span className={styles.costCurrency}>{PRICE_SYMBOL}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};
