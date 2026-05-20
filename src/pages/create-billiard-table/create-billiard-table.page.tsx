import { useQueryClient } from '@tanstack/react-query';
import { notification } from 'antd';
import type { AxiosError } from 'axios';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useApi } from '@/api/contexts/api';
import { useCreateBilliardTable } from '@/api/hooks/billiard_tables/create-billiard-table.mutation';
import {
  BilliardTableForm,
  BilliardTableFormMode,
  type BilliardTableFormSubmitPayload,
} from '@/components/billiard-table-form';
import { BilliardTableFormPage } from '@/components/billiard-table-form-page';
import { AppRoute } from '@/constants/app-route.constants';

export const CreateBilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();
  const { mutateAsync: createTable, isPending: isCreatingTable } =
    useCreateBilliardTable();

  const handleSubmit = async ({
    values,
    photoItems,
  }: BilliardTableFormSubmitPayload) => {
    try {
      const createdTable = await createTable({
        title: values.title,
        description: values.description,
        type: values.type,
        hourlyPrice: values.hourlyPrice,
      });

      const newFiles = photoItems
        .filter((item) => item.kind === 'new')
        .map((item) => item.file);

      if (newFiles.length) {
        await billiardTablesService.uploadTablePhotos(
          createdTable.id,
          newFiles,
        );
        await queryClient.refetchQueries({ queryKey: ['tables'] });
        await queryClient.refetchQueries({
          queryKey: ['tables', createdTable.id],
        });
      }

      notification.success({ message: 'Стол создан' });
      void navigate(AppRoute.BILLIARD_TABLE.replace(':id', createdTable.id));
    } catch (error) {
      const axiosError = error as AxiosError<{ message?: string }>;

      notification.error({
        message: 'Не удалось создать стол',
        description:
          axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
      });
    }
  };

  const handleCancel = () => {
    void navigate(AppRoute.BILLIARD_TABLES);
  };

  return (
    <BilliardTableFormPage
      eyebrow="Каталог"
      title="Создание стола"
      subtitle="Параметры, описание и фото нового стола"
      formId="billiardTableForm"
      submitText="Сохранить"
      isSubmitDisabled={isCreatingTable}
      isSpinning={isCreatingTable}
      onCancel={handleCancel}
    >
      <BilliardTableForm
        formId="billiardTableForm"
        hideActions
        mode={BilliardTableFormMode.Create}
        submitText="Сохранить"
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </BilliardTableFormPage>
  );
};
