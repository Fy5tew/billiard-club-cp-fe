import { Card, Spin, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCreateBilliardTable } from '@/api/hooks/billiard_tables/create-billiard-table.mutation';
import {
  BilliardTableForm,
  BilliardTableFormMode,
  type BilliardTableSchema,
} from '@/components/billiard-table-form';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './create-billiard-table.styles.module.scss';

export const CreateBilliardTablePage: FC = () => {
  const navigate = useNavigate();
  const { mutateAsync: createTable, isPending: isCreatingTable } =
    useCreateBilliardTable();

  const handleSubmit = async (data: BilliardTableSchema) => {
    await createTable(data);
    void navigate(AppRoute.BILLIARD_TABLES);
  };

  const handleCancel = () => {
    void navigate(AppRoute.BILLIARD_TABLES);
  };

  return (
    <Card className={styles.panel}>
      <Typography.Title level={2}>Создание стола</Typography.Title>
      <Spin spinning={isCreatingTable}>
        <BilliardTableForm
          mode={BilliardTableFormMode.Create}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </Spin>
    </Card>
  );
};
