import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBookingByUserId } from '@/api/hooks/bookings/booking-by-user-id.query';
import { useDeleteUserById } from '@/api/hooks/users/delete-user-by-id.mutation';
import { useUserById } from '@/api/hooks/users/user-by-id.query';
import { Loader } from '@/components/loader';
import { UserPanel } from '@/components/user-panel';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

export const UserPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    data: user,
    isPending: isPendingUser,
    isError: isUserError,
  } = useUserById(id ?? '');
  const {
    data: bookingsByUser,
    isPending: isPendingBookings,
    isError: isBookingsError,
  } = useBookingByUserId(id ?? '');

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
      title: `Вы уверены, что хотите удалить пользователя ${name} ${surname}`,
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
    return <h1>Something went wrong</h1>;
  }

  if (!user) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <>
      <UserPanel
        title="Профиль пользователя"
        user={user}
        bookingsTitle="История бронирований пользователя"
        bookingsByUser={bookingsByUser}
        canViewBookings={canViewBookingsByUser}
        canEdit={canEditUser}
        canDelete={canDeleteUser}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
};
