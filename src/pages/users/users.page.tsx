import { Card, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useUsers } from '@/api/hooks/users/users.query';
import { Loader } from '@/components/loader';
import { UsersTable } from '@/components/users-table';
import { AppRoute } from '@/constants/app-route.constants';

import { PAGE_SIZE } from './users.constants';
import styles from './users.styles.module.scss';

export const UsersPage: FC = () => {
  const navigate = useNavigate();
  const { data: users, isPending, isError } = useUsers();

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  return (
    <Card className={styles.panel}>
      <Typography.Title>Пользователи</Typography.Title>
      <UsersTable
        users={users}
        pagination={{ pageSize: PAGE_SIZE }}
        onRow={({ id }) => ({
          onClick: () => navigate(AppRoute.USER.replace(':id', id)),
          style: { cursor: 'pointer' },
        })}
      />
    </Card>
  );
};
