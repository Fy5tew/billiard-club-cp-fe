import type { TableProps } from 'antd';

import type { UserResponseBody } from '@/api/types/users.types';

export type UsersTableProps = {
  users: UserResponseBody[];
} & Omit<TableProps<UserResponseBody>, 'colums' | 'dataSource' | 'rowKey'>;
