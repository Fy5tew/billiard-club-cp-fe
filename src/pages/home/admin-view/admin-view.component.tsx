import { Button, Card, Flex, List, theme, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useUpcomingBookings } from '@/api/hooks/bookings/upcoming-bookings.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './user-view.styles.module.scss';

export const AdminView: FC = () => {
  const navigate = useNavigate();
  const { token } = theme.useToken();
  const { data: upcomingBookings, isLoading } = useUpcomingBookings();

  const handleAllBookingsBottonClick = () => {
    void navigate(AppRoute.BOOKINGS);
  };

  const handleCardClick = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Typography.Title style={{ textAlign: 'center' }}>
        Панель управления{' '}
        <span style={{ color: token.colorPrimary }}>bccp</span>
      </Typography.Title>
      <Flex justify="space-between" gap="large" style={{ marginBottom: 24 }}>
        <Typography.Title level={2} style={{ margin: 0 }}>
          Предстоящие бронирования
        </Typography.Title>
        <Button onClick={handleAllBookingsBottonClick}>Все бронирования</Button>
      </Flex>
      {!upcomingBookings?.length ? (
        <Flex align="center" justify="center" flex={1}>
          <Typography.Title level={3} type="secondary">
            Список бронирований на сегодня пуст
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
            dataSource={upcomingBookings}
            renderItem={(booking) => (
              <List.Item>
                <BookingCard booking={booking} onClick={handleCardClick} />
              </List.Item>
            )}
          />
        </div>
      )}{' '}
    </Card>
  );
};
