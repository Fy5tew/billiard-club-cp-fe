import {
  UserOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { Card, Tag, Typography, Space, Avatar, Divider, Statistic } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { BookingStatus } from '@/api/types/booking.types';
import { OUTDATED_BOOKING_STATUSES } from '@/constants/bookings.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';

import type { BookingCardProps } from './booking-card.types';

export const BookingCard: FC<BookingCardProps> = ({ booking, onClick }) => {
  const { user, billiardTable, startTime, endTime, totalCost } = booking;

  const isOutdatedBooking = dayjs(startTime).utc().isBefore(dayjs().utc());
  const status =
    isOutdatedBooking && OUTDATED_BOOKING_STATUSES.includes(booking.status)
      ? BookingStatus.Outdated
      : booking.status;

  const handleClick = () => {
    onClick?.(booking);
  };

  const start = dayjs(startTime).utc();
  const end = dayjs(endTime).utc();
  const durationInHours = end.diff(start, 'hour', true);

  return (
    <Card
      hoverable
      onClick={handleClick}
      style={{ width: '100%' }}
      title={
        <Space>
          <CalendarOutlined />
          <Typography.Text>{start.format('DD.MM.YYYY')}</Typography.Text>
        </Space>
      }
      extra={
        <Tag color={bookingStatusToColor(status)}>
          {bookingStatusToText(status)}
        </Tag>
      }
    >
      <Space align="center" style={{ marginBottom: 16 }}>
        <Avatar src={user?.photoUrl} icon={<UserOutlined />} size="large" />
        <Space direction="vertical" size={0}>
          <Typography.Text strong>
            {user ? `${user.name} ${user.surname}` : 'Удаленный пользователь'}
          </Typography.Text>
          <Typography.Text type="secondary">{user?.email}</Typography.Text>
        </Space>
      </Space>
      <Typography.Title level={5} style={{ marginTop: 0 }}>
        {billiardTable?.title || 'Стол не найден'}
      </Typography.Title>

      <Space split={<Divider type="vertical" />} style={{ fontSize: 13 }}>
        <Typography.Text type="secondary">
          Начало: {start.utc().format('HH:mm')}
        </Typography.Text>
        <Typography.Text type="secondary">
          Конец: {end.utc().format('HH:mm')}
        </Typography.Text>
        <Typography.Text type="secondary">
          {durationInHours.toFixed(1)} ч.
        </Typography.Text>
      </Space>
      <Divider style={{ margin: '12px 0' }} />
      <Statistic
        title="Итоговая стоимость"
        value={totalCost}
        precision={2}
        styles={{ content: { fontSize: 20, fontWeight: 'bold' } }}
        prefix={<ClockCircleOutlined style={{ fontSize: 14 }} />}
        suffix={
          <Typography.Text type="secondary" style={{ fontSize: 14 }}>
            {PRICE_SYMBOL}
          </Typography.Text>
        }
      />
    </Card>
  );
};
