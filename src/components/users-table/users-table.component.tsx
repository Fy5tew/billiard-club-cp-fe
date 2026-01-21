import { Table } from 'antd';
import type { FC } from 'react';

import { usersColumns } from './users-table.columns';
import type { UsersTableProps } from './users-table.types';

export const UsersTable: FC<UsersTableProps> = ({ users, ...tableProps }) => {
  return (
    <Table
      {...tableProps}
      columns={usersColumns}
      dataSource={users}
      rowKey="id"
    />
  );
};
