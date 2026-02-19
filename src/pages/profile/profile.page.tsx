import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyBookings } from '@/api/hooks/bookings/my-bookings.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useDeleteProfile } from '@/api/hooks/users/delete-profile.mutation';
import { Loader } from '@/components/loader';
import { UserPanel } from '@/components/user-panel';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

export const ProfilePage: FC = () => {
  const navigate = useNavigate();

  const {
    data: user,
    isPending: isPendingUser,
    isError: isUserError,
  } = useCurrentUser();
  const {
    data: bookingsByUser,
    isPending: isPendingBookings,
    isError: isBookingsError,
  } = useMyBookings();
  const { mutateAsync: deleteProfile } = useDeleteProfile();
  const { canEditProfile, canDeleteProfile } = useCurrentUserUsersPermissions();
  const { canViewBookings, canViewSelfBookings } =
    useCurrentUserBookingsPermissions();

  const handleEdit = () => {
    void navigate(AppRoute.EDIT_PROFILE);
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

  if (isPendingUser || isPendingBookings) {
    return <Loader />;
  }

  if (isUserError || isBookingsError) {
    return <h1>Something went wrong...</h1>;
  }

  return (
    <UserPanel
      title="Ваш профиль"
      user={user}
      bookingsTitle="Ваши Бронирования"
      bookingsByUser={bookingsByUser}
      canViewBookings={!canViewBookings && canViewSelfBookings}
      canEdit={canEditProfile}
      canDelete={canDeleteProfile}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
};
