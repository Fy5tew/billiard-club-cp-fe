import { Card, Flex, List, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyBookings } from '@/api/hooks/bookings/my-bookings.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './my-bookings.styles.module.scss';

export const MyBookingsPage: FC = () => {
  const navigate = useNavigate();
  const { data: bookings, isPending, isError } = useMyBookings();

  const handleCardClick = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return (
      <Flex align="center" justify="center" style={{ height: '100%' }}>
        <Typography.Title level={3} type="danger">
          Не удалось загрузить список бронирований
        </Typography.Title>
      </Flex>
    );
  }

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large" style={{ marginBottom: 24 }}>
        <Typography.Title style={{ margin: 0 }}>
          Мои Бронирования
        </Typography.Title>{' '}
      </Flex>
      {!bookings?.length ? (
        <Flex align="center" justify="center" flex={1}>
          <Typography.Title level={2} type="secondary">
            Список бронирований пуст
          </Typography.Title>
        </Flex>
      ) : (
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: '4px',
          }}
        >
          <List
            grid={{
              gutter: 16,
              xs: 1,
              sm: 1,
              md: 2,
              lg: 2,
              xl: 3,
              xxl: 3,
            }}
            dataSource={bookings}
            renderItem={(booking) => (
              <List.Item>
                <BookingCard booking={booking} onClick={handleCardClick} />
              </List.Item>
            )}
          />
        </div>
      )}
    </Card>
  );
};
