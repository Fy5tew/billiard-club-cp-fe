import { Card, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBilliardTableById } from '@/api/hooks/billiard_tables/billiard-table-by-id.query';
import { useDeleteBilliardTablePhotoById } from '@/api/hooks/billiard_tables/delete-billiard-table-photo-by-id.mutation';
import { useReorderBilliardTablePhotos } from '@/api/hooks/billiard_tables/reorder-billiard-table-photos.mutation';
import { useUpdateBilliardTableById } from '@/api/hooks/billiard_tables/update-billiard-table-by-id.mutation';
import { useUpdateBilliardTableStatusById } from '@/api/hooks/billiard_tables/update-billiard-table-status-by-id.mutation';
import { useUploadBilliardTablePhotos } from '@/api/hooks/billiard_tables/upload-billiard-table-photos.mutation';
import type { BilliardTablePhotoId } from '@/api/types/billiard-tables.types';
import {
  BilliardTableForm,
  BilliardTableFormMode,
  type BilliardTableSchema,
} from '@/components/billiard-table-form';
import { BilliardTablePhotoManager } from '@/components/billiard-table-photo-manager';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';

import styles from './edit-billiard-table.styles.module.scss';

export const EditBilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const tableId = id ?? '';
  const { data: table, isPending, isError } = useBilliardTableById(tableId);
  const { canEditTable, canEditTableStatus } =
    useCurrentUserBilliardTablesPermissions();

  const mode = canEditTable
    ? BilliardTableFormMode.Edit
    : canEditTableStatus
      ? BilliardTableFormMode.EditStatus
      : BilliardTableFormMode.Disabled;

  const { mutateAsync: updateTable, isPending: isUpdatingTable } =
    useUpdateBilliardTableById(tableId);
  const { mutateAsync: updateTableStatus, isPending: isUpdatingTableStatus } =
    useUpdateBilliardTableStatusById(tableId);
  const { mutateAsync: uploadPhotos, isPending: isUploadingPhotos } =
    useUploadBilliardTablePhotos(tableId);
  const { mutateAsync: deletePhoto, isPending: isDeletingPhoto } =
    useDeleteBilliardTablePhotoById(tableId);
  const { mutateAsync: reorderPhotos, isPending: isReorderingPhotos } =
    useReorderBilliardTablePhotos(tableId);

  const isUpdating =
    isUpdatingTable ||
    isUpdatingTableStatus ||
    isUploadingPhotos ||
    isDeletingPhoto ||
    isReorderingPhotos;

  const handleSubmit = async (data: BilliardTableSchema) => {
    switch (mode) {
      case BilliardTableFormMode.Edit:
        await updateTable(data);
        break;
      case BilliardTableFormMode.EditStatus:
        await updateTableStatus(data);
        break;
    }

    if (data.id) {
      void navigate(AppRoute.BILLIARD_TABLE.replace(':id', data.id));
    }
  };

  const handleCancel = () => {
    if (table) {
      void navigate(AppRoute.BILLIARD_TABLE.replace(':id', table.id));
    }
  };

  const handleUploadPhotos = async (files: File[]) => {
    await uploadPhotos(files);
  };

  const handleDeletePhoto = async (photoId: BilliardTablePhotoId) => {
    await deletePhoto(photoId);
  };

  const handleReorderPhotos = async (photoIds: BilliardTablePhotoId[]) => {
    await reorderPhotos({ photoIds });
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  if (!table) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          minHeight: 0,
        },
      }}
    >
      <div className={styles.content}>
        <Typography.Title level={2} className={styles.title}>
          Редактирование стола
        </Typography.Title>
        <Spin spinning={isUpdating} className={styles.formContainer}>
          <BilliardTableForm
            mode={mode}
            defaultValues={table}
            photoManager={
              mode === BilliardTableFormMode.Edit ? (
                <BilliardTablePhotoManager
                  photos={table.photos}
                  isPending={isUpdating}
                  onUpload={handleUploadPhotos}
                  onDelete={handleDeletePhoto}
                  onReorder={handleReorderPhotos}
                />
              ) : undefined
            }
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </Spin>
      </div>
    </Card>
  );
};
