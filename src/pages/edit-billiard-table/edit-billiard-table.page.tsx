import { Card, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useBilliardTableById } from '@/api/hooks/billiard_tables/billiard-table-by-id.query';
import { useUpdateBilliardTableById } from '@/api/hooks/billiard_tables/update-billiard-table-by-id.mutation';
import { useUpdateBilliardTableStatusById } from '@/api/hooks/billiard_tables/update-billiard-table-status-by-id.mutation';
import {
  BilliardTableForm,
  BilliardTableFormMode,
  type BilliardTableSchema,
} from '@/components/billiard-table-form';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';

import styles from './edit-billiard-table.styles.module.scss';

export const EditBilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: table, isPending, isError } = useBilliardTableById(id ?? '');
  const { canEditTable, canEditTableStatus } =
    useCurrentUserBilliardTablesPermissions();

  const mode = canEditTable
    ? BilliardTableFormMode.Edit
    : canEditTableStatus
      ? BilliardTableFormMode.EditStatus
      : BilliardTableFormMode.Disabled;

  const { mutateAsync: updateTable, isPending: isUpdatingTable } =
    useUpdateBilliardTableById(id ?? '');
  const { mutateAsync: updateTableStatus, isPending: isUpdatingTableStatus } =
    useUpdateBilliardTableStatusById(id ?? '');

  const isUpdating = isUpdatingTable || isUpdatingTableStatus;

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
    <Card className={styles.panel}>
      <Typography.Title>Редактирование стола</Typography.Title>
      <Spin spinning={isUpdating}>
        <BilliardTableForm
          mode={mode}
          defaultValues={table}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Spin>
    </Card>
  );
};
