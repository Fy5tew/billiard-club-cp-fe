import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Empty, Flex, Modal, Typography } from 'antd';
import dayjs from 'dayjs';
import { useMemo, type FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBookings } from '@/api/hooks/bookings/bookings.query';
import { useDeleteUserById } from '@/api/hooks/users/delete-user-by-id.mutation';
import { useUserById } from '@/api/hooks/users/user-by-id.query';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import { UserRole } from '@/api/types/users.types';
import { BookingHistoryCard } from '@/components/booking-history-card';
import { RowsSkeleton } from '@/components/content-skeletons';
import {
  ProfileSurface,
  ProfileSurfaceSection,
} from '@/components/profile-surface';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

import { mapPartialBookingsFiltersToSearchParams } from '../bookings/bookings.utils';

const RECENT_ITEMS_LIMIT = 3;

const getRecentBookings = (bookings: FullBookingResponseBody[]) => {
  return [...bookings]
    .sort(
      (left, right) =>
        dayjs(right.startTime).valueOf() - dayjs(left.startTime).valueOf(),
    )
    .slice(0, RECENT_ITEMS_LIMIT);
};

export const UserPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: user,
    isPending: isPendingUser,
    isError: isUserError,
  } = useUserById(id ?? '');
  const bookingsQuery = useBookings(id ? { userId: id } : {});
  const isPlainUser = user?.role === UserRole.User;
  const recentBookings = useMemo(
    () => getRecentBookings(bookingsQuery.data ?? []),
    [bookingsQuery.data],
  );

  const { mutateAsync: deleteUser } = useDeleteUserById(user?.id ?? '');
  const { canEditUser, canDeleteUser } = useCurrentUserUsersPermissions();
  const { canViewBookingsByUser } = useCurrentUserBookingsPermissions();

  const handleEdit = () => {
    if (!user) return;

    void navigate(AppRoute.EDIT_USER.replace(':id', user.id));
  };

  const handleDelete = () => {
    if (!user) return;

    const handleOk = async () => {
      await deleteUser();
      void navigate(AppRoute.USERS);
    };

    const { name, surname } = user;

    Modal.confirm({
      title: `Вы уверены, что хотите удалить пользователя ${name} ${surname}?`,
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Удалить',
      cancelText: 'Отмена',
      onOk: handleOk,
    });
  };

  const handleOpenBooking = ({ id: bookingId }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', bookingId));
  };

  const handleOpenUserBookings = () => {
    if (!user) {
      return;
    }

    const searchParams = mapPartialBookingsFiltersToSearchParams({
      userId: user.id,
    });
    void navigate(`${AppRoute.BOOKINGS}?${searchParams.toString()}`);
  };

  if (isUserError) {
    return (
      <Flex align="center" justify="center" style={{ height: '100%' }}>
        <Typography.Title level={3} type="danger">
          Не удалось загрузить профиль пользователя
        </Typography.Title>
      </Flex>
    );
  }

  if (!user && !isPendingUser) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <ProfileSurface
      eyebrow="Пользователи"
      title="Профиль пользователя"
      subtitle="Профиль, контакты и роль пользователя"
      user={user}
      canEdit={canEditUser}
      canDelete={canDeleteUser}
      editTooltip="Редактировать информацию"
      deleteTooltip="Удалить пользователя"
      isLoading={isPendingUser}
      onEdit={handleEdit}
      onDelete={handleDelete}
    >
      {canViewBookingsByUser && isPlainUser && (
        <ProfileSurfaceSection
          title="Последние бронирования пользователя"
          action={
            <Button onClick={handleOpenUserBookings}>Все бронирования</Button>
          }
          isLoading={bookingsQuery.isFetching}
          loadingFallback={<RowsSkeleton rowCount={3} />}
          isEmpty={!recentBookings.length && !bookingsQuery.isError}
          emptyFallback={
            <Flex align="center" justify="center" style={{ minHeight: 120 }}>
              <Empty description="У пользователя пока нет бронирований" />
            </Flex>
          }
        >
          {bookingsQuery.isError ? (
            <Flex align="center" justify="center" style={{ minHeight: 120 }}>
              <Typography.Text type="danger">
                Не удалось загрузить бронирования пользователя
              </Typography.Text>
            </Flex>
          ) : (
            <Flex vertical gap={16}>
              {recentBookings.map((booking) => (
                <BookingHistoryCard
                  key={booking.id}
                  booking={booking}
                  onOpen={handleOpenBooking}
                />
              ))}
            </Flex>
          )}
        </ProfileSurfaceSection>
      )}
    </ProfileSurface>
  );
};
