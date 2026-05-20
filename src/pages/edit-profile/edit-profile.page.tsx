import { Button, Card, Flex, Spin } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useDeleteProfilePhoto } from '@/api/hooks/users/delete-profile-photo.mutation';
import { useUpdateProfilePhoto } from '@/api/hooks/users/update-profile-photo.mutation';
import { useUpdateProfile } from '@/api/hooks/users/update-profile.mutation';
import {
  EditUserForm,
  EditUserFormMode,
  type EditUserSchema,
} from '@/components/edit-user-form';
import { Loader } from '@/components/loader';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './edit-profile.styles.module.scss';

export const EditProfilePage: FC = () => {
  const navigate = useNavigate();

  const { data: currentUser, isPending, isError } = useCurrentUser();

  const { mutateAsync: updateProfile, isPending: isUpdatingData } =
    useUpdateProfile();
  const { mutateAsync: updateProfilePhoto, isPending: isUpdatingPhoto } =
    useUpdateProfilePhoto();
  const { mutateAsync: deleteProfilePhoto, isPending: isDeletingPhoto } =
    useDeleteProfilePhoto();

  const isUpdating = isUpdatingData || isUpdatingPhoto || isDeletingPhoto;

  const handleSubmit = async (data: EditUserSchema) => {
    try {
      const promises: Promise<any>[] = [updateProfile(data)];

      if (data.photoUrl !== currentUser?.photoUrl) {
        if (data.photoUrl === null) {
          promises.push(deleteProfilePhoto());
        } else if (data.photoUrl instanceof File) {
          promises.push(updateProfilePhoto(data.photoUrl));
        }
      }

      await Promise.all(promises);
      await navigate(AppRoute.PROFILE);
    } catch {
      /* empty */
    }
  };

  const handleCancel = () => {
    void navigate(AppRoute.PROFILE);
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Не удалось загрузить данные профиля</h1>;
  }

  return (
    <div className={styles.page}>
      <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
        <Flex vertical gap="large" className={styles.content}>
          <PageHeader
            eyebrow="Профиль"
            title="Редактирование профиля"
            subtitle="Изменение личных данных и фото"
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
                mode={EditUserFormMode.EditProfile}
                defaultValues={currentUser}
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
