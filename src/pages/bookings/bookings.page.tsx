import { Card, Flex, List, Tabs, Typography, type TabsProps } from 'antd';
import { useState, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useBookings } from '@/api/hooks/bookings/bookings.query';
import {
  BookingStatus,
  type FullBookingResponseBody,
} from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';

import styles from './bookings.styles.module.scss';

const TABS: TabsProps['items'] = [
  {
    key: String(BookingStatus.Pending),
    label: bookingStatusToText(BookingStatus.Pending),
  },
  {
    key: String(BookingStatus.Rejected),
    label: bookingStatusToText(BookingStatus.Rejected),
  },
  {
    key: String(BookingStatus.Cancelled),
    label: bookingStatusToText(BookingStatus.Cancelled),
  },
  {
    key: String(BookingStatus.Confirmed),
    label: bookingStatusToText(BookingStatus.Confirmed),
  },
  {
    key: String(BookingStatus.Paid),
    label: bookingStatusToText(BookingStatus.Paid),
  },
];

export const BookingsPage: FC = () => {
  const navigate = useNavigate();
  const { data: bookings, isPending, isError } = useBookings();
  const [selectedTab, setSelectedTab] = useState<BookingStatus>(
    BookingStatus.Pending,
  );

  const handleCardClick = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  const handleTabChange = (newTab: string) => {
    setSelectedTab(Number(newTab) as BookingStatus);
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

  const filteredBookings = bookings.filter(
    ({ status }) => status === selectedTab,
  );

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large" style={{ marginBottom: 24 }}>
        <Typography.Title style={{ margin: 0 }}>
          Бронирования
        </Typography.Title>{' '}
      </Flex>
      <Tabs
        items={TABS}
        activeKey={String(selectedTab)}
        onChange={handleTabChange}
      />
      {!filteredBookings?.length ? (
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
            dataSource={filteredBookings}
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
