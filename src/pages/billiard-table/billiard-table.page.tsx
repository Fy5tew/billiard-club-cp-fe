import {
  CalendarTwoTone,
  DeleteTwoTone,
  EditTwoTone,
  ExclamationCircleFilled,
} from '@ant-design/icons';
import {
  Button,
  Card,
  Empty,
  Flex,
  Modal,
  Space,
  Tag,
  Tooltip,
  Typography,
  theme,
} from 'antd';
import dayjs from 'dayjs';
import { useMemo, useState, type FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBilliardTableById } from '@/api/hooks/billiard_tables/billiard-table-by-id.query';
import { useDeleteBilliardTableById } from '@/api/hooks/billiard_tables/delete-billiard-table-by-id.mutation';
import { useBookings } from '@/api/hooks/bookings/bookings.query';
import {
  BilliardTableStatus,
  type BilliardTableResponseBody,
} from '@/api/types/billiard-tables.types';
import {
  BookingStatus,
  type FullBookingResponseBody,
} from '@/api/types/booking.types';
import { BilliardTablePhotoGallery } from '@/components/billiard-table-photo-gallery';
import { BookingHistoryCard } from '@/components/booking-history-card';
import {
  DetailPanelSkeleton,
  RowsSkeleton,
} from '@/components/content-skeletons';
import { CreateBookingModal } from '@/components/create-booking-modal';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { billiardTableStatusToColor } from '@/utils/billiard-table-status-to-color.util';
import { billiardTableStatusToIcon } from '@/utils/billiard-table-status-to-icon.util';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import styles from './billiard-table.styles.module.scss';
import { mapPartialBookingsFiltersToSearchParams } from '../bookings/bookings.utils';

const RECENT_BOOKINGS_LIMIT = 3;

const getRecentBookings = (bookings: FullBookingResponseBody[]) => {
  const getPriority = (booking: FullBookingResponseBody): number => {
    if (isOutdatedBooking(booking)) {
      return 2;
    }

    if (booking.status === BookingStatus.Paid) {
      return 0;
    }

    if (booking.status === BookingStatus.Confirmed) {
      return 1;
    }

    return 2;
  };

  return [...bookings]
    .sort((left, right) => {
      const priorityDiff = getPriority(left) - getPriority(right);

      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      const startDiff =
        dayjs(right.startTime).valueOf() - dayjs(left.startTime).valueOf();

      if (startDiff !== 0) {
        return startDiff;
      }

      return dayjs(right.createdAt).valueOf() - dayjs(left.createdAt).valueOf();
    })
    .slice(0, RECENT_BOOKINGS_LIMIT);
};

const getBookActionLabel = (canBookTableManual: boolean) =>
  canBookTableManual ? 'Добавить бронирование' : 'Забронировать';

const getDescription = (table: BilliardTableResponseBody) =>
  table.description || 'Описание для этого стола пока не добавлено.';

const getTableSubtitle = (
  canViewBookingsByTable: boolean,
  canEdit: boolean,
  canDeleteTable: boolean,
) =>
  canViewBookingsByTable || canEdit || canDeleteTable
    ? 'Характеристики стола, статус и недавние бронирования'
    : 'Фото, описание и стоимость стола';

export const BilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { token } = theme.useToken();

  const {
    canEditTable,
    canEditTableStatus,
    canDeleteTable,
    canViewBlockedTables,
  } = useCurrentUserBilliardTablesPermissions();
  const { canBookTable, canBookTableManual, canViewBookingsByTable } =
    useCurrentUserBookingsPermissions();
  const { data: table, isPending } = useBilliardTableById(id ?? '');
  const bookingsQuery = useBookings(
    id && canViewBookingsByTable ? { billiardTableId: id } : {},
    canViewBookingsByTable,
  );

  const { mutateAsync: deleteTable } = useDeleteBilliardTableById(id ?? '');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const recentBookings = useMemo(
    () => getRecentBookings(bookingsQuery.data ?? []),
    [bookingsQuery.data],
  );

  const handleEdit = () => {
    if (!table) {
      return;
    }

    void navigate(AppRoute.EDIT_BILLIARD_TABLE.replace(':id', table.id));
  };

  const handleDelete = () => {
    if (!table) {
      return;
    }

    Modal.confirm({
      title: `Вы уверены, что хотите удалить стол "${table.title}"?`,
      content: 'Это действие невозможно отменить.',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Удалить',
      cancelText: 'Отмена',
      onOk: async () => {
        await deleteTable();
        void navigate(AppRoute.BILLIARD_TABLES);
      },
    });
  };

  const handleOpenBooking = ({ id: bookingId }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', bookingId));
  };

  const handleOpenAllBookings = () => {
    if (!table) {
      return;
    }

    const searchParams = mapPartialBookingsFiltersToSearchParams({
      billiardTableId: table.id,
    });

    void navigate(`${AppRoute.BOOKINGS}?${searchParams.toString()}`);
  };

  const handleOpenBookingModal = () => {
    setIsBookingModalOpen(true);
  };

  const handleCloseBookingModal = () => {
    setIsBookingModalOpen(false);
  };

  if (isPending) {
    return (
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <DetailPanelSkeleton sectionCount={4} />
      </Card>
    );
  }

  if (!table) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const canEdit = canEditTable || canEditTableStatus;
  const canCreateBooking =
    (canBookTable || canBookTableManual) &&
    table.status === BilliardTableStatus.Available;

  return (
    <>
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <div className={styles.page}>
          <div className={styles.header}>
            <PageHeader
              eyebrow="Каталог"
              title={table.title}
              subtitle={getTableSubtitle(
                canViewBookingsByTable,
                canEdit,
                canDeleteTable,
              )}
              actions={
                <div className={styles.headerActions}>
                  <Space align="center" className={styles.headerActionsRow}>
                    {canViewBlockedTables && (
                      <Tag
                        className={styles.statusTag}
                        color={billiardTableStatusToColor(table.status)}
                        icon={billiardTableStatusToIcon(table.status)}
                      >
                        {billiardTableStatusToText(table.status)}
                      </Tag>
                    )}

                    {canEdit && (
                      <Tooltip title="Редактировать стол">
                        <Button size="large" type="text" onClick={handleEdit}>
                          <EditTwoTone />
                        </Button>
                      </Tooltip>
                    )}

                    {canDeleteTable && (
                      <Tooltip title="Удалить стол">
                        <Button
                          danger
                          size="large"
                          type="text"
                          onClick={handleDelete}
                        >
                          <DeleteTwoTone twoToneColor={token.colorError} />
                        </Button>
                      </Tooltip>
                    )}
                  </Space>

                  {canCreateBooking && (
                    <div className={styles.bookingActionRow}>
                      <Button
                        type="primary"
                        icon={<CalendarTwoTone twoToneColor="#ffffff" />}
                        onClick={handleOpenBookingModal}
                      >
                        {getBookActionLabel(canBookTableManual)}
                      </Button>
                    </div>
                  )}
                </div>
              }
            />
          </div>

          <section className={styles.hero}>
            <div className={styles.descriptionBlock}>
              <Typography.Text className={styles.factLabel}>
                Описание
              </Typography.Text>
              <Typography.Paragraph className={styles.descriptionValue}>
                {getDescription(table)}
              </Typography.Paragraph>
            </div>

            <div className={styles.metricsColumn}>
              <div
                className={`${styles.metricCard} ${styles.metricCardAccent}`}
              >
                <Typography.Text className={styles.metricLabel}>
                  Тип стола
                </Typography.Text>
                <Typography.Text className={styles.metricValue}>
                  {billiardTableTypeToText(table.type)}
                </Typography.Text>
              </div>

              <div
                className={`${styles.metricCard} ${styles.metricCardStrong}`}
              >
                <Typography.Text className={styles.metricLabel}>
                  Стоимость
                </Typography.Text>
                <Typography.Text className={styles.metricValueLarge}>
                  {table.hourlyPrice} {PRICE_SYMBOL}
                </Typography.Text>
                <Typography.Text className={styles.metricHint}>
                  за час игры
                </Typography.Text>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <Flex
              justify="space-between"
              align="center"
              className={styles.sectionHeader}
              wrap
            >
              <Typography.Title level={3} className={styles.sectionTitle}>
                Фотографии стола
              </Typography.Title>
            </Flex>
            <BilliardTablePhotoGallery photos={table.photos} />
          </section>

          {canViewBookingsByTable && (
            <section className={styles.section}>
              <Flex
                justify="space-between"
                align="center"
                className={styles.sectionHeader}
                wrap
              >
                <Typography.Title level={3} className={styles.sectionTitle}>
                  Недавние бронирования
                </Typography.Title>
                <Button onClick={handleOpenAllBookings}>
                  Все бронирования
                </Button>
              </Flex>

              {bookingsQuery.isFetching ? (
                <RowsSkeleton rowCount={3} />
              ) : bookingsQuery.isError ? (
                <Flex
                  vertical
                  align="center"
                  justify="center"
                  className={styles.emptyState}
                >
                  <Typography.Text type="danger">
                    Не удалось загрузить бронирования для этого стола.
                  </Typography.Text>
                </Flex>
              ) : !recentBookings.length ? (
                <Flex
                  vertical
                  align="center"
                  justify="center"
                  className={styles.emptyState}
                  gap="middle"
                >
                  <Empty description="Для этого стола пока нет бронирований" />
                </Flex>
              ) : (
                <Space
                  direction="vertical"
                  size={16}
                  className={styles.bookingsList}
                >
                  {recentBookings.map((booking) => (
                    <BookingHistoryCard
                      key={booking.id}
                      booking={booking}
                      subjectMode="user"
                      onOpen={handleOpenBooking}
                    />
                  ))}
                </Space>
              )}
            </section>
          )}
        </div>
      </Card>

      <CreateBookingModal
        mode={canBookTableManual ? 'user' : 'self'}
        visible={isBookingModalOpen}
        tableId={table.id}
        tableTitle={table.title}
        hourlyPrice={table.hourlyPrice}
        onCancel={handleCloseBookingModal}
      />
    </>
  );
};
