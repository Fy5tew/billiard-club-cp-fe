import { Card, Empty, Flex, List, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyBookings } from '@/api/hooks/bookings/my-bookings.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { BookingHistoryCard } from '@/components/booking-history-card';
import { RowsSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './my-bookings.styles.module.scss';

export const MyBookingsPage: FC = () => {
  const navigate = useNavigate();
  const bookingsQuery = useMyBookings();
  const bookings = bookingsQuery.data ?? [];
  const isBookingsLoading = bookingsQuery.isFetching;
  const isError = bookingsQuery.isError && !bookingsQuery.data;

  const handleOpenBooking = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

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
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <Flex vertical gap="large" className={styles.content}>
        <PageHeader
          eyebrow="История операций"
          title="Мои бронирования"
          subtitle="Ваши бронирования, статусы и ближайшие визиты"
        />

        <div className={styles.scrollArea}>
          {isBookingsLoading ? (
            <div className={styles.loadingState}>
              <RowsSkeleton rowCount={5} />
            </div>
          ) : !bookings.length ? (
            <div className={styles.emptyState}>
              <Empty description="У вас пока нет бронирований" />
            </div>
          ) : (
            <List
              className={styles.list}
              dataSource={bookings}
              renderItem={(booking) => (
                <List.Item className={styles.listItem}>
                  <BookingHistoryCard
                    booking={booking}
                    onOpen={handleOpenBooking}
                  />
                </List.Item>
              )}
            />
          )}
        </div>
      </Flex>
    </Card>
  );
};
