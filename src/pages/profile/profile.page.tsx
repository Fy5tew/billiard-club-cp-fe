import { ExclamationCircleFilled } from '@ant-design/icons';
import { Button, Empty, Flex, Modal, Typography } from 'antd';
import dayjs from 'dayjs';
import { useMemo, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyBookings } from '@/api/hooks/bookings/my-bookings.query';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useDeleteProfile } from '@/api/hooks/users/delete-profile.mutation';
import type { FullBookingResponseBody } from '@/api/types/booking.types';
import type { TournamentRegistrationDto } from '@/api/types/tournaments.types';
import { UserRole } from '@/api/types/users.types';
import { BookingHistoryCard } from '@/components/booking-history-card';
import { RowsSkeleton } from '@/components/content-skeletons';
import {
  ProfileSurface,
  ProfileSurfaceSection,
} from '@/components/profile-surface';
import { TournamentHistoryCard } from '@/components/tournament-history-card';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

const RECENT_ITEMS_LIMIT = 3;

const getRecentBookings = (bookings: FullBookingResponseBody[]) => {
  return [...bookings]
    .sort(
      (left, right) =>
        dayjs(right.startTime).valueOf() - dayjs(left.startTime).valueOf(),
    )
    .slice(0, RECENT_ITEMS_LIMIT);
};

const getRecentRegistrations = (registrations: TournamentRegistrationDto[]) => {
  return [...registrations]
    .sort(
      (left, right) =>
        dayjs(right.createdAt).valueOf() - dayjs(left.createdAt).valueOf(),
    )
    .slice(0, RECENT_ITEMS_LIMIT);
};

export const ProfilePage: FC = () => {
  const navigate = useNavigate();

  const {
    data: user,
    isPending: isPendingUser,
    isError: isUserError,
  } = useCurrentUser();
  const isPlainUser = user?.role === UserRole.User;

  const {
    data: bookingsByUser,
    isPending: isPendingBookings,
    isError: isBookingsError,
  } = useMyBookings(isPlainUser);
  const {
    data: registrations,
    isPending: isPendingRegistrations,
    isError: isRegistrationsError,
  } = useMyTournamentRegistrations(isPlainUser);
  const { mutateAsync: deleteProfile } = useDeleteProfile();
  const { canEditProfile, canDeleteProfile } = useCurrentUserUsersPermissions();

  const recentBookings = useMemo(
    () => getRecentBookings(bookingsByUser ?? []),
    [bookingsByUser],
  );
  const recentRegistrations = useMemo(
    () => getRecentRegistrations(registrations ?? []),
    [registrations],
  );

  const handleEdit = () => {
    void navigate(AppRoute.EDIT_PROFILE);
  };

  const handleOpenBooking = ({ id }: FullBookingResponseBody) => {
    void navigate(AppRoute.BOOKING.replace(':id', id));
  };

  const handleOpenTournamentRegistration = (
    registration: TournamentRegistrationDto,
  ) => {
    void navigate(
      AppRoute.TOURNAMENT.replace(':id', registration.tournamentId),
    );
  };

  const handleDelete = () => {
    const handleOk = async () => {
      await deleteProfile();
      void navigate(AppRoute.LOGOUT);
    };

    Modal.confirm({
      title: 'Вы уверены, что хотите удалить свой аккаунт?',
      content: 'Это действие невозможно отменить',
      icon: <ExclamationCircleFilled />,
      okType: 'danger',
      okText: 'Удалить',
      cancelText: 'Отмена',
      onOk: handleOk,
    });
  };

  if (isUserError) {
    return (
      <Flex align="center" justify="center" style={{ height: '100%' }}>
        <Typography.Title level={3} type="danger">
          Не удалось загрузить профиль
        </Typography.Title>
      </Flex>
    );
  }

  return (
    <ProfileSurface
      eyebrow="Профиль"
      title="Ваш профиль"
      subtitle="Личные данные, фото и настройки аккаунта"
      user={user}
      canEdit={canEditProfile}
      canDelete={canDeleteProfile}
      editTooltip="Редактировать информацию"
      deleteTooltip="Удалить аккаунт"
      isLoading={isPendingUser}
      onEdit={handleEdit}
      onDelete={handleDelete}
    >
      {isPlainUser && (
        <ProfileSurfaceSection
          title="Последние бронирования"
          action={
            recentBookings.length ? (
              <Button onClick={() => void navigate(AppRoute.MY_BOOKINGS)}>
                Все бронирования
              </Button>
            ) : (
              <Button
                type="primary"
                onClick={() => void navigate(AppRoute.CREATE_BOOKING)}
              >
                Забронировать стол
              </Button>
            )
          }
          isLoading={isPendingBookings}
          loadingFallback={<RowsSkeleton rowCount={3} />}
          isEmpty={!recentBookings.length && !isBookingsError}
          emptyFallback={
            <Flex vertical align="center" justify="center" gap="middle">
              <Empty description="У вас пока нет бронирований" />
              <Button
                type="primary"
                onClick={() => void navigate(AppRoute.CREATE_BOOKING)}
              >
                Забронировать стол
              </Button>
            </Flex>
          }
        >
          {isBookingsError ? (
            <Flex align="center" justify="center" style={{ minHeight: 120 }}>
              <Typography.Text type="danger">
                Не удалось загрузить бронирования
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

      {isPlainUser && (
        <ProfileSurfaceSection
          title="Последние заявки на турниры"
          action={
            recentRegistrations.length ? (
              <Button
                onClick={() =>
                  void navigate(AppRoute.MY_TOURNAMENT_REGISTRATIONS)
                }
              >
                Все заявки на турниры
              </Button>
            ) : (
              <Button
                type="primary"
                onClick={() => void navigate(AppRoute.TOURNAMENTS)}
              >
                Перейти к турнирам
              </Button>
            )
          }
          isLoading={isPendingRegistrations}
          loadingFallback={<RowsSkeleton rowCount={3} />}
          isEmpty={!recentRegistrations.length && !isRegistrationsError}
          emptyFallback={
            <Flex vertical align="center" justify="center" gap="middle">
              <Empty description="У вас пока нет заявок на турниры" />
              <Button
                type="primary"
                onClick={() => void navigate(AppRoute.TOURNAMENTS)}
              >
                Перейти к турнирам
              </Button>
            </Flex>
          }
        >
          {isRegistrationsError ? (
            <Flex align="center" justify="center" style={{ minHeight: 120 }}>
              <Typography.Text type="danger">
                Не удалось загрузить заявки на турниры
              </Typography.Text>
            </Flex>
          ) : (
            <Flex vertical gap={16}>
              {recentRegistrations.map((item) => (
                <TournamentHistoryCard
                  key={item.id}
                  registration={item}
                  tournament={item.tournament ?? null}
                  onOpen={handleOpenTournamentRegistration}
                />
              ))}
            </Flex>
          )}
        </ProfileSurfaceSection>
      )}
    </ProfileSurface>
  );
};
