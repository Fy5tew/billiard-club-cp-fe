import { ExclamationCircleFilled, TagOutlined } from '@ant-design/icons';
import { Button, Card, Flex, Modal, Spin, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBookingById } from '@/api/hooks/bookings/booking-by-id.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { BookingStatus } from '@/api/types/booking.types';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { UserAvatar } from '@/components/user-avatar';
import { AppRoute } from '@/constants/app-route.constants';
import { PRICE_SYMBOL } from '@/constants/content.constants';
import { billiardTableStatusToColor } from '@/utils/billiard-table-status-to-color.util';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';
import { bookingStatusToColor } from '@/utils/booking-status-to-color.util';
import { bookingStatusToText } from '@/utils/booking-status-to-text.util';
import { formatPriceValue } from '@/utils/format-price.util';
import { isOutdatedBooking } from '@/utils/is-outdated-booking.util';

import { useBookingActions } from './booking-actions.hook';
import { useBookingPermissions } from './booking-permissions.hook';
import styles from './booking.styles.module.scss';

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

type DetailItemProps = {
  label: string;
  value: string;
};

const DetailItem: FC<DetailItemProps> = ({ label, value }) => {
  return (
    <div className={styles.detailItem}>
      <Typography.Text className={styles.detailLabel}>{label}</Typography.Text>
      <Typography.Text className={styles.detailValue}>{value}</Typography.Text>
    </div>
  );
};

const getBookingEyebrow = (isSelfBooking: boolean) =>
  isSelfBooking ? 'История операций' : 'Операции';

const getBookingSubtitle = (isSelfBooking: boolean) =>
  isSelfBooking
    ? 'Время, стол и статус вашего бронирования'
    : 'Время, стол, клиент и статус бронирования';

export const BookingPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: currentUser } = useCurrentUser();
  const { data: booking, isPending } = useBookingById(id ?? '');

  const {
    canCancelBooking,
    canConfirmBooking,
    canRejectBooking,
    canPayBookingManual,
  } = useBookingPermissions(booking);

  const {
    isPending: isActionRunning,
    cancelBooking,
    confirmBooking,
    rejectBooking,
    payBookingManual,
  } = useBookingActions(booking?.id ?? '');

  if (isPending) {
    return (
      <Card
        className={styles.panel}
        styles={{
          body: {
            height: '100%',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <DetailPanelSkeleton sectionCount={4} />
      </Card>
    );
  }

  if (!booking) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const { user, billiardTable, startTime, endTime, totalCost } = booking;
  const isSelfBooking = !!currentUser && !!user && currentUser.id === user.id;

  const start = dayjs(startTime).utc();
  const end = dayjs(endTime).utc();
  const durationMinutes = end.diff(start, 'minute');
  const formattedTotalCost = formatPriceValue(totalCost);
  const formattedHourlyPrice = formatPriceValue(billiardTable?.hourlyPrice);

  const isOutdated = isOutdatedBooking(booking);
  const status = isOutdated ? BookingStatus.Outdated : booking.status;
  const isApproved =
    status === BookingStatus.Confirmed || status === BookingStatus.Paid;

  const tablePhotoUrl = billiardTable?.photos?.[0]?.photoUrl ?? null;

  const handleUserClick = () => {
    if (user?.id) {
      void navigate(AppRoute.USER.replace(':id', user.id));
    }
  };

  const handleOpenTable = () => {
    if (billiardTable?.id) {
      void navigate(AppRoute.BILLIARD_TABLE.replace(':id', billiardTable.id));
    }
  };

  const handleCancelBooking = () => {
    Modal.confirm({
      title: 'Вы уверены, что хотите отменить бронирование?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Отменить',
      cancelText: 'Назад',
      onOk: () => cancelBooking(),
    });
  };

  const handleConfirmBooking = () => {
    Modal.confirm({
      title: 'Вы уверены, что хотите подтвердить бронирование?',
      content: 'Это действие можно будет отменить в будущем',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Подтвердить',
      cancelText: 'Назад',
      onOk: () => confirmBooking(),
    });
  };

  const handleRejectBooking = () => {
    Modal.confirm({
      title: 'Вы уверены, что хотите отклонить бронирование?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Отклонить',
      cancelText: 'Назад',
      onOk: () => rejectBooking(),
    });
  };

  const handlePayBookingManual = () => {
    Modal.confirm({
      title: 'Вы уверены, что хотите подтвердить оплату бронирования?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Подтвердить',
      cancelText: 'Назад',
      onOk: () => payBookingManual(),
    });
  };

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Spin size="large" spinning={isActionRunning}>
        <Flex vertical gap="large" className={styles.content}>
          <PageHeader
            eyebrow={getBookingEyebrow(isSelfBooking)}
            title="Детали бронирования"
            subtitle={getBookingSubtitle(isSelfBooking)}
            actions={
              <Tag
                className={styles.statusTag}
                color={bookingStatusToColor(status)}
              >
                {bookingStatusToText(status)}
              </Tag>
            }
          />

          <div className={styles.heroGrid}>
            <Card className={styles.summaryCard}>
              <Flex vertical gap="large" className={styles.summaryContent}>
                <div className={styles.summaryTop}>
                  <div>
                    <Typography.Text className={styles.sectionEyebrow}>
                      Бронирование
                    </Typography.Text>
                    <Typography.Title level={3} className={styles.sectionTitle}>
                      {billiardTable?.title ?? 'Информация о столе недоступна'}
                    </Typography.Title>
                  </div>

                  <div className={styles.pricePanel}>
                    <Typography.Text className={styles.priceLabel}>
                      Стоимость
                    </Typography.Text>
                    <Flex align="baseline" gap={8}>
                      <Typography.Text className={styles.priceValue}>
                        {formattedTotalCost}
                      </Typography.Text>
                      <Typography.Text className={styles.priceCurrency}>
                        {PRICE_SYMBOL}
                      </Typography.Text>
                    </Flex>
                  </div>
                </div>

                <div className={styles.detailsGrid}>
                  <DetailItem label="Дата" value={start.format('DD.MM.YYYY')} />
                  <DetailItem
                    label="Время"
                    value={`${start.format('HH:mm')} - ${end.format('HH:mm')}`}
                  />
                  <DetailItem
                    label="Длительность"
                    value={formatBookingDuration(durationMinutes)}
                  />
                  <DetailItem
                    label="Создано"
                    value={dayjs(booking.createdAt)
                      .utc()
                      .format('DD.MM.YYYY HH:mm')}
                  />
                </div>

                {!isSelfBooking && (
                  <Card
                    size="small"
                    className={`${styles.userCard} ${user?.id ? styles.userCardInteractive : ''}`}
                    onClick={user?.id ? handleUserClick : undefined}
                  >
                    <Flex align="center" gap="middle">
                      <UserAvatar
                        size={64}
                        src={user?.photoUrl}
                        name={user?.name}
                        surname={user?.surname}
                      />

                      <Flex vertical className={styles.userMeta}>
                        <Typography.Text className={styles.sectionEyebrow}>
                          Клиент
                        </Typography.Text>
                        {user ? (
                          <Typography.Text className={styles.userName}>
                            {user.name} {user.surname}
                          </Typography.Text>
                        ) : (
                          <Typography.Title
                            level={4}
                            className={styles.userNameFallback}
                          >
                            Неизвестный клиент
                          </Typography.Title>
                        )}
                        <Typography.Text type="secondary">
                          {user?.email ?? 'Email недоступен'}
                        </Typography.Text>
                      </Flex>
                    </Flex>
                  </Card>
                )}

                <div className={styles.summaryBottom}>
                  {isSelfBooking && isApproved && (
                    <div className={styles.noticeInline}>
                      <Typography.Text className={styles.noticeText}>
                        Приходите за 5-10 минут до начала бронирования.
                      </Typography.Text>
                    </div>
                  )}

                  {!isOutdated && (
                    <Flex gap="small" wrap className={styles.actions}>
                      {canCancelBooking && (
                        <Button
                          className={styles.actionButtonDanger}
                          onClick={handleCancelBooking}
                        >
                          Отменить бронирование
                        </Button>
                      )}
                      {canConfirmBooking && (
                        <Button
                          className={styles.actionButtonPrimary}
                          onClick={handleConfirmBooking}
                        >
                          Подтвердить бронирование
                        </Button>
                      )}
                      {canRejectBooking && (
                        <Button
                          className={styles.actionButtonDanger}
                          onClick={handleRejectBooking}
                        >
                          Отклонить бронирование
                        </Button>
                      )}
                      {canPayBookingManual && (
                        <Button
                          className={styles.actionButtonSuccess}
                          onClick={handlePayBookingManual}
                        >
                          Отметить оплату
                        </Button>
                      )}
                    </Flex>
                  )}
                </div>
              </Flex>
            </Card>

            <Card
              hoverable
              className={styles.tableCard}
              onClick={handleOpenTable}
            >
              <Flex vertical gap="middle" className={styles.tableContent}>
                <div className={styles.tableMedia}>
                  {tablePhotoUrl ? (
                    <img
                      src={tablePhotoUrl}
                      alt={billiardTable?.title ?? 'Стол'}
                      className={styles.tableImage}
                    />
                  ) : (
                    <div className={styles.tablePlaceholder}>
                      <TagOutlined className={styles.tablePlaceholderIcon} />
                      <Typography.Text className={styles.tablePlaceholderText}>
                        Фото стола пока нет
                      </Typography.Text>
                    </div>
                  )}
                </div>

                <div>
                  <Typography.Text className={styles.sectionEyebrow}>
                    Стол
                  </Typography.Text>
                  <Typography.Title level={4} className={styles.tableTitle}>
                    {billiardTable?.title ?? 'Информация о столе недоступна'}
                  </Typography.Title>
                </div>

                {billiardTable && (
                  <Flex wrap gap="small">
                    <Tag className={styles.tableMetaTag} color="blue">
                      {billiardTableTypeToText(billiardTable.type)}
                    </Tag>
                    <Tag
                      className={styles.tableMetaTag}
                      color={billiardTableStatusToColor(billiardTable.status)}
                    >
                      {billiardTableStatusToText(billiardTable.status)}
                    </Tag>
                  </Flex>
                )}

                <div className={styles.tableFactsGrid}>
                  <DetailItem
                    label="Цена за час"
                    value={
                      billiardTable
                        ? `${formattedHourlyPrice} ${PRICE_SYMBOL}`
                        : 'Недоступно'
                    }
                  />
                </div>

                <Typography.Paragraph className={styles.tableDescription}>
                  {billiardTable?.description || 'Описание стола не указано'}
                </Typography.Paragraph>
              </Flex>
            </Card>
          </div>
        </Flex>
      </Spin>
    </Card>
  );
};
