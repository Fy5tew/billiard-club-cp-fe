import { Avatar, Skeleton, Table, Tag } from 'antd';
import type { FC } from 'react';

import type { UserResponseBody } from '@/api/types/users.types';

import { usersColumns } from './users-table.columns';
import styles from './users-table.styles.module.scss';
import type { UsersTableProps } from './users-table.types';

const SKELETON_ROW_COUNT = 4;

const getSkeletonUsers = (): UserResponseBody[] => {
  return Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => ({
    id: `skeleton-${index}`,
    name: '',
    surname: '',
    email: '',
    role: 0,
    status: 0,
    photoUrl: '',
  })) as UserResponseBody[];
};

export const UsersTable: FC<UsersTableProps> = ({
  users,
  isLoading = false,
  ...tableProps
}) => {
  const columns = isLoading
    ? usersColumns.map((column) => {
        if (column.key === 'photo') {
          return {
            ...column,
            sorter: false,
            render: () => <Avatar shape="circle" size={32} />,
          };
        }

        if (column.key === 'role' || column.key === 'status') {
          return {
            ...column,
            sorter: false,
            render: () => (
              <Tag className={[styles.statusTag, styles.skeletonTag].join(' ')}>
                &nbsp;
              </Tag>
            ),
          };
        }

        return {
          ...column,
          sorter: false,
          render: () => (
            <Skeleton.Input
              active
              size="small"
              block
              style={{ height: 16, maxWidth: '85%' }}
            />
          ),
        };
      })
    : usersColumns;

  return (
    <div className={styles.tableWrapper}>
      <div className={styles.scrollArea}>
        <Table
          {...tableProps}
          columns={columns}
          dataSource={isLoading ? getSkeletonUsers() : users}
          rowKey="id"
          pagination={false}
        />
      </div>
    </div>
  );
};
