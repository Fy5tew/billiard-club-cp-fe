import { ExclamationCircleFilled } from '@ant-design/icons';
import { Modal } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useDeleteProfile } from '@/api/hooks/users/delete-profile.mutation';
import { Loader } from '@/components/loader';
import { UserPanel } from '@/components/user-panel';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

export const ProfilePage: FC = () => {
  const navigate = useNavigate();

  const { data: user, isPending, isError } = useCurrentUser();
  const { mutateAsync: deleteProfile } = useDeleteProfile();
  const { canEditProfile, canDeleteProfile } = useCurrentUserUsersPermissions();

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

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong...</h1>;
  }

  return (
    <UserPanel
      title="Ваш профиль"
      user={user}
      canEdit={canEditProfile}
      canDelete={canDeleteProfile}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
};
