import { Card, Flex, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { BookingStatus } from '@/api/types/booking.types';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';
import { formatPriceValue } from '@/utils/format-price.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import styles from './booking-history-card.styles.module.scss';
import type { BookingHistoryCardProps } from './booking-history-card.types';

const formatBookingDuration = (durationMinutes: number): string => {
  const hours = Math.floor(durationMinutes / 60);
  const minutes = durationMinutes % 60;
  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ч`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} мин`);
  }

  return parts.join(' ') || '0 мин';
};

export const BookingHistoryCard: FC<BookingHistoryCardProps> = ({
  booking,
  onOpen,
  subjectMode = 'table',
}) => {
  const start = dayjs(booking.startTime).utc();
  const end = dayjs(booking.endTime).utc();
  const durationMinutes = end.diff(start, 'minute');

  const isOutdated = isOutdatedBooking(booking);
  const status = isOutdated ? BookingStatus.Outdated : booking.status;

  const subjectTitle =
    subjectMode === 'user'
      ? [booking.user?.name, booking.user?.surname].filter(Boolean).join(' ') ||
        booking.user?.email ||
        'Пользователь не найден'
      : (booking.billiardTable?.title ?? 'Стол не найден');

  const handleCardClick = () => {
    onOpen?.(booking);
  };

  return (
    <Card
      size="small"
      hoverable={!!onOpen}
      className={styles.card}
      onClick={handleCardClick}
    >
      <div className={styles.layout}>
        <div className={styles.primaryColumn}>
          <div className={styles.headingRow}>
            <div className={styles.headingCopy}>
              <Typography.Title level={4} className={styles.cardTitle}>
                {subjectTitle}
              </Typography.Title>
              <Typography.Text className={styles.timeValue}>
                {start.format('DD.MM.YYYY')} · {start.format('HH:mm')} -{' '}
                {end.format('HH:mm')}
              </Typography.Text>
            </div>

            <Tag
              className={styles.statusTag}
              color={bookingStatusToColor(status)}
            >
              {bookingStatusToText(status)}
            </Tag>
          </div>

          <div className={styles.detailsRow}>
            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Дата брони
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {start.format('DD.MM.YYYY')}
              </Typography.Text>
            </div>

            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Время
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {start.format('HH:mm')} - {end.format('HH:mm')}
              </Typography.Text>
            </div>

            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Длительность
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {formatBookingDuration(durationMinutes)}
              </Typography.Text>
            </div>
          </div>
        </div>

        <div className={styles.priceColumn}>
          <Typography.Text className={styles.priceLabel}>
            Стоимость
          </Typography.Text>
          <Flex align="baseline" gap={6} className={styles.priceBlock}>
            <Typography.Text className={styles.priceValue}>
              {formatPriceValue(booking.totalCost)}
            </Typography.Text>
            <Typography.Text className={styles.priceCurrency}>
              {PRICE_SYMBOL}
            </Typography.Text>
          </Flex>
        </div>
      </div>
    </Card>
  );
};
