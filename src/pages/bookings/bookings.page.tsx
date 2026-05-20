import {
  Button,
  Card,
  Flex,
  List,
  Modal,
  Tabs,
  Typography,
  type TabsProps,
} from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useBilliardTablesSimplified } from '@/api/hooks/billiard_tables/billiard-tables-simplified.query';
import { useBookings } from '@/api/hooks/bookings/bookings.query';
import { useUsersSimplified } from '@/api/hooks/users/users-simplified.query';
import {
  BookingStatus,
  type FullBookingResponseBody,
} from '@/api/types/booking.types';
import { BookingCard } from '@/components/booking-card';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { FilterButton } from '@/components/filter-button';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';
import {
  isValidMaxRangeValue,
  isValidMinRangeValue,
} from '@/utils/numeric-range-filter.util';

import { BookingsFilters } from './bookings-filters.component';
import styles from './bookings.styles.module.scss';
import {
  getBookingsFiltersFromSearchParams,
  getDefaultBookingsFilters,
  hasBookingsAdditionalFilters,
  mapBookingsFiltersToQueryParams,
  mapBookingsFiltersToSearchParams,
} from './bookings.utils';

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
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const appliedFilters = useMemo(
    () =>
      getBookingsFiltersFromSearchParams(
        new URLSearchParams(searchParamsString),
      ),
    [searchParamsString],
  );
  const {
    draftFilters,
    isFiltersModalOpen,
    setDraftFilters,
    updateAppliedFilters,
    handleFiltersApply,
    handleFiltersModalClose,
    handleFiltersModalOpen,
    handleFiltersReset,
  } = useListPageFilters({
    appliedFilters,
    getDefaultFilters: getDefaultBookingsFilters,
    mapFiltersToSearchParams: mapBookingsFiltersToSearchParams,
    setSearchParams,
  });

  const queryParams = useMemo(
    () => mapBookingsFiltersToQueryParams(appliedFilters),
    [appliedFilters],
  );
  const bookingsQuery = useBookings(queryParams);
  const tablesQuery = useBilliardTablesSimplified();
  const usersQuery = useUsersSimplified();
  const visibleBookings = useMemo(
    () =>
      (bookingsQuery.data ?? []).filter(
        (booking) =>
          appliedFilters.includeOutdated || !isOutdatedBooking(booking),
      ),
    [appliedFilters.includeOutdated, bookingsQuery.data],
  );
  const isBookingsLoading = bookingsQuery.isFetching;
  const isError = bookingsQuery.isError && !bookingsQuery.data;

  const handleCardClick = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  const handleCreateBookingClick = () => {
    void navigate(AppRoute.CREATE_BOOKING);
  };

  const handleTabChange = (status: string) => {
    updateAppliedFilters({
      ...appliedFilters,
      status: Number(status) as BookingStatus,
    });
  };

  const handleBilliardTableChange = (billiardTableId?: string) => {
    setDraftFilters((current) => ({ ...current, billiardTableId }));
  };

  const handleUserChange = (userId?: string) => {
    setDraftFilters((current) => ({ ...current, userId }));
  };

  const handleBookingDateRangeChange = (
    bookingDateRange?: typeof draftFilters.bookingDateRange,
  ) => {
    setDraftFilters((current) => ({ ...current, bookingDateRange }));
  };

  const handleCreatedDateRangeChange = (
    createdDateRange?: typeof draftFilters.createdDateRange,
  ) => {
    setDraftFilters((current) => ({ ...current, createdDateRange }));
  };

  const handleIncludeOutdatedChange = (includeOutdated: boolean) => {
    setDraftFilters((current) => ({ ...current, includeOutdated }));
  };

  const handleMinTotalCostChange = (minTotalCost?: number) => {
    if (!isValidMinRangeValue(minTotalCost, draftFilters.maxTotalCost)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, minTotalCost }));
  };

  const handleMaxTotalCostChange = (maxTotalCost?: number) => {
    if (!isValidMaxRangeValue(draftFilters.minTotalCost, maxTotalCost)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, maxTotalCost }));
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

  const emptyTitle = hasBookingsAdditionalFilters(appliedFilters)
    ? 'По выбранным фильтрам ничего не найдено'
    : 'Список бронирований пуст';

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <PageHeader
        eyebrow="Операции"
        title="Бронирования"
        subtitle="Бронирования клиентов и инструменты для обработки"
        actions={
          <>
            <Button type="primary" onClick={handleCreateBookingClick}>
              Создать бронирование
            </Button>
            <FilterButton
              hasActiveFilters={hasBookingsAdditionalFilters(appliedFilters)}
              onClick={handleFiltersModalOpen}
            />
          </>
        }
      />
      <Tabs
        items={TABS}
        activeKey={String(appliedFilters.status)}
        onChange={handleTabChange}
      />
      <div className={styles.content}>
        <div className={styles.scrollArea}>
          {isBookingsLoading ? (
            <CardGridSkeleton
              cardCount={6}
              cardHeight={292}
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
          ) : !visibleBookings.length ? (
            <Flex align="center" justify="center" className={styles.emptyState}>
              <Typography.Title level={2} type="secondary">
                {emptyTitle}
              </Typography.Title>
            </Flex>
          ) : (
            <div className={styles.listWrap}>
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
                dataSource={visibleBookings}
                renderItem={(booking) => (
                  <List.Item>
                    <BookingCard booking={booking} onClick={handleCardClick} />
                  </List.Item>
                )}
              />
            </div>
          )}
        </div>
      </div>
      <Modal
        open={isFiltersModalOpen}
        title="Фильтры"
        width={720}
        footer={
          <Flex justify="space-between" gap="small">
            <Button danger onClick={handleFiltersReset}>
              Сбросить
            </Button>
            <Flex gap="small">
              <Button onClick={handleFiltersModalClose}>Отмена</Button>
              <Button type="primary" onClick={handleFiltersApply}>
                Применить
              </Button>
            </Flex>
          </Flex>
        }
        onCancel={handleFiltersModalClose}
      >
        <BookingsFilters
          filters={draftFilters}
          tables={tablesQuery.data ?? []}
          users={usersQuery.data ?? []}
          onBilliardTableChange={handleBilliardTableChange}
          onUserChange={handleUserChange}
          onBookingDateRangeChange={handleBookingDateRangeChange}
          onCreatedDateRangeChange={handleCreatedDateRangeChange}
          onIncludeOutdatedChange={handleIncludeOutdatedChange}
          onMinTotalCostChange={handleMinTotalCostChange}
          onMaxTotalCostChange={handleMaxTotalCostChange}
        />
      </Modal>
    </Card>
  );
};
