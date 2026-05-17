import { Button, Card, Flex, List, theme, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useUpcomingBookings } from '@/api/hooks/bookings/upcoming-bookings.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './admin-view.styles.module.scss';

export const AdminView: FC = () => {
  const navigate = useNavigate();
  const { token } = theme.useToken();
  const { data: upcomingBookings = [], isFetching: isUpcomingBookingsLoading } =
    useUpcomingBookings();

  const handleAllBookingsBottonClick = () => {
    void navigate(AppRoute.BOOKINGS);
  };

  const handleCreateBookingClick = () => {
    void navigate(AppRoute.CREATE_BOOKING);
  };

  const handleCardClick = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Typography.Title level={2} className={styles.pageTitle}>
        Панель управления{' '}
        <span style={{ color: token.colorPrimary }}>bccp</span>
      </Typography.Title>
      <div className={styles.content}>
        <Flex
          justify="space-between"
          gap="large"
          className={styles.sectionHeader}
        >
          <Typography.Title level={2} style={{ margin: 0 }}>
            Предстоящие бронирования
          </Typography.Title>
          <Flex gap="small">
            <Button type="primary" onClick={handleCreateBookingClick}>
              Создать бронь
            </Button>
            <Button onClick={handleAllBookingsBottonClick}>
              Все бронирования
            </Button>
          </Flex>
        </Flex>
        <div className={styles.scrollArea}>
          {isUpcomingBookingsLoading ? (
            <CardGridSkeleton
              cardCount={6}
              cardHeight={244}
              grid={{
                gutter: 16,
                xs: 1,
                sm: 1,
                md: 2,
                lg: 2,
                xl: 3,
                xxl: 3,
              }}
            />
          ) : !upcomingBookings.length ? (
            <Flex align="center" justify="center" className={styles.emptyState}>
              <Typography.Title level={3} type="secondary">
                Список бронирований на сегодня пуст
              </Typography.Title>
            </Flex>
          ) : (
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
          )}
        </div>
      </div>
    </Card>
  );
};
