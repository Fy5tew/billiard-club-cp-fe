import { Card, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useDeleteUserPhotoById } from '@/api/hooks/users/delete-user-photo-by-id.mutation';
import { useUpdateUserById } from '@/api/hooks/users/update-user-by-id.mutation';
import { useUpdateUserPhotoById } from '@/api/hooks/users/update-user-photo-by-id.mutation';
import { useUserById } from '@/api/hooks/users/user-by-id.query';
import {
  EditUserForm,
  EditUserFormMode,
  type EditUserSchema,
} from '@/components/edit-user-form';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './edit-user.styles.module.scss';

export const EditUserPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: user, isLoading, isError } = useUserById(id ?? '');

  const { mutateAsync: updateUser, isPending: isUpdatingData } =
    useUpdateUserById(user?.id ?? '');
  const { mutateAsync: updateUserPhoto, isPending: isUpdatingPhoto } =
    useUpdateUserPhotoById(user?.id ?? '');
  const { mutateAsync: deleteUserPhoto, isPending: isDeletingPhoto } =
    useDeleteUserPhotoById(user?.id ?? '');

  const isUpdating = isUpdatingData || isUpdatingPhoto || isDeletingPhoto;

  const handleSubmit = async (data: EditUserSchema) => {
    try {
      const promises: Promise<any>[] = [updateUser(data)];

      if (data.photoUrl !== user?.photoUrl) {
        if (data.photoUrl === null) {
          promises.push(deleteUserPhoto());
        } else if (data.photoUrl instanceof File) {
          promises.push(updateUserPhoto(data.photoUrl));
        }
      }

      await Promise.all(promises);
      await navigate(AppRoute.USER.replace(':id', user?.id ?? ''));
    } catch {
      /* empty */
    }
  };

  const handleCancel = () => {
    void navigate(AppRoute.USER.replace(':id', user?.id ?? ''));
  };

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  if (!user) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <Card className={styles.panel}>
      <Typography.Title level={2}>Редактирование профиля</Typography.Title>
      <Spin spinning={isUpdating}>
        <div className={styles.formWrapper}>
          <EditUserForm
            mode={EditUserFormMode.EditUser}
            defaultValues={user}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>
      </Spin>
    </Card>
  );
};
