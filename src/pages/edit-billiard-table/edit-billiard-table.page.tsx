import { useQueryClient } from '@tanstack/react-query';
import { notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useApi } from '@/api/contexts/api';
import { useBilliardTableById } from '@/api/hooks/billiard_tables/billiard-table-by-id.query';
import { useUpdateBilliardTableById } from '@/api/hooks/billiard_tables/update-billiard-table-by-id.mutation';
import { useUpdateBilliardTableStatusById } from '@/api/hooks/billiard_tables/update-billiard-table-status-by-id.mutation';
import type {
  BilliardTableId,
  BilliardTablePhotoId,
  BilliardTablePhotoResponseBody,
} from '@/api/types/billiard-tables.types';
import {
  BilliardTableForm,
  BilliardTableFormMode,
  type BilliardTableFormSubmitPayload,
} from '@/components/billiard-table-form';
import { BilliardTableFormPage } from '@/components/billiard-table-form-page';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';

const getUploadedPhotoIds = (
  uploadedPhotos: BilliardTablePhotoResponseBody[],
  existingPhotoIds: BilliardTablePhotoId[],
) => {
  const existingIdsSet = new Set(existingPhotoIds);

  return uploadedPhotos
    .filter((photo) => !existingIdsSet.has(photo.id))
    .sort((left, right) => left.sortOrder - right.sortOrder)
    .map((photo) => photo.id);
};

export const EditBilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();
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

  const isUpdating = isUpdatingTable || isUpdatingTableStatus;

  const handlePhotoChanges = async (
    nextTableId: BilliardTableId,
    payload: BilliardTableFormSubmitPayload,
  ) => {
    const { photoItems, deletedPhotoIds } = payload;
    const existingPhotoIds = photoItems
      .filter((item) => item.kind === 'existing')
      .map((item) => item.photoId);

    if (deletedPhotoIds.length) {
      await billiardTablesService.updateTablePhotos(nextTableId, {
        photoIdsToDelete: deletedPhotoIds,
        orderedPhotoIds: existingPhotoIds,
      });
    }

    const newFiles = photoItems
      .filter((item) => item.kind === 'new')
      .map((item) => item.file);

    let finalPhotoIds: BilliardTablePhotoId[] = [...existingPhotoIds];

    if (newFiles.length) {
      const uploadedTable = await billiardTablesService.uploadTablePhotos(
        nextTableId,
        newFiles,
      );
      const uploadedPhotoIds = getUploadedPhotoIds(
        uploadedTable.photos,
        existingPhotoIds,
      );

      let uploadedPhotoIndex = 0;

      finalPhotoIds = photoItems.reduce<BilliardTablePhotoId[]>((acc, item) => {
        if (item.kind === 'existing') {
          acc.push(item.photoId);

          return acc;
        }

        const uploadedPhotoId = uploadedPhotoIds[uploadedPhotoIndex];

        if (uploadedPhotoId) {
          acc.push(uploadedPhotoId);
          uploadedPhotoIndex += 1;
        }

        return acc;
      }, []);
    } else {
      finalPhotoIds = photoItems
        .filter((item) => item.kind === 'existing')
        .map((item) => item.photoId);
    }

    if (finalPhotoIds.length) {
      await billiardTablesService.reorderTablePhotos(nextTableId, {
        photoIds: finalPhotoIds,
      });
    }

    await queryClient.refetchQueries({ queryKey: ['tables'] });
    await queryClient.refetchQueries({ queryKey: ['tables', nextTableId] });
  };

  const handleSubmit = async (payload: BilliardTableFormSubmitPayload) => {
    try {
      const { values } = payload;

      const nextTable =
        mode === BilliardTableFormMode.Edit
          ? await updateTable(values)
          : await updateTableStatus({ status: values.status });

      if (mode === BilliardTableFormMode.Edit) {
        await handlePhotoChanges(nextTable.id, payload);
      }

      notification.success({ message: 'Стол обновлён' });
      void navigate(AppRoute.BILLIARD_TABLE.replace(':id', nextTable.id));
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      notification.error({
        message: 'Не удалось обновить стол',
        description:
          axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
      });
    }
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError || !table) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const handleCancel = () => {
    void navigate(AppRoute.BILLIARD_TABLE.replace(':id', table.id));
  };

  return (
    <BilliardTableFormPage
      eyebrow="Каталог"
      title="Редактирование стола"
      subtitle="Параметры, описание и фото стола"
      formId="billiardTableForm"
      submitText="Сохранить"
      isSubmitDisabled={isUpdating || mode === BilliardTableFormMode.Disabled}
      isSpinning={isUpdating}
      onCancel={handleCancel}
    >
      <BilliardTableForm
        formId="billiardTableForm"
        hideActions
        mode={mode}
        submitText="Сохранить"
        defaultValues={{
          id: table.id,
          title: table.title,
          description: table.description,
          type: table.type,
          status: table.status,
          hourlyPrice: table.hourlyPrice,
        }}
        defaultPhotos={table.photos}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </BilliardTableFormPage>
  );
};
