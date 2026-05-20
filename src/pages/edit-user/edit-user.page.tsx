import { Button, Card, Flex, Spin } from 'antd';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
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
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './edit-user.styles.module.scss';

export const EditUserPage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: currentUser, isPending: isPendingCurrentUser } =
    useCurrentUser();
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

  if (isLoading || isPendingCurrentUser) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Не удалось загрузить данные пользователя</h1>;
  }

  if (!user) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  if (currentUser?.id === user.id) {
    return <Navigate to={AppRoute.EDIT_PROFILE} replace />;
  }

  return (
    <div className={styles.page}>
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <Flex vertical gap="large" className={styles.content}>
          <PageHeader
            eyebrow="Пользователи"
            title="Редактирование пользователя"
            subtitle="Изменение контактов, фото и роли пользователя"
            actions={
              <>
                <Button
                  danger
                  type="default"
                  htmlType="button"
                  onClick={handleCancel}
                  className={styles.cancelButton}
                >
                  Отменить
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  form="editUserForm"
                  className={styles.submitButton}
                >
                  Сохранить
                </Button>
              </>
            }
          />

          <Spin spinning={isUpdating} wrapperClassName={styles.spinWrapper}>
            <div className={styles.formWrapper}>
              <EditUserForm
                formId="editUserForm"
                hideActions
                mode={EditUserFormMode.EditUser}
                defaultValues={user}
                onSubmit={handleSubmit}
                onCancel={handleCancel}
              />
            </div>
          </Spin>
        </Flex>
      </Card>
    </div>
  );
};
