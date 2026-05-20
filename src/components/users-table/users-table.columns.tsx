import { Tag, type TableColumnsType } from 'antd';

import type {
  UserResponseBody,
  UserRole,
  UserStatus,
} from '@/api/types/users.types';
import { UserAvatar } from '@/components/user-avatar';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import styles from './users-table.styles.module.scss';

export const usersColumns: TableColumnsType<UserResponseBody> = [
  {
    title: 'Фото',
    dataIndex: 'photoUrl',
    key: 'photo',
    render: (url: string, user) => (
      <UserAvatar src={url} name={user.name} surname={user.surname} />
    ),
  },
  {
    title: 'Имя',
    dataIndex: 'name',
    key: 'name',
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    title: 'Фамилия',
    dataIndex: 'surname',
    key: 'surname',
    sorter: (a, b) => a.surname.localeCompare(b.surname),
  },
  {
    title: 'Email',
    dataIndex: 'email',
    key: 'email',
    sorter: (a, b) => a.email.localeCompare(b.email),
  },
  {
    title: 'Роль',
    dataIndex: 'role',
    key: 'role',
    sorter: (a, b) => a.role - b.role,
    render: (role: UserRole) => (
      <Tag className={styles.statusTag} color={userRoleToColor(role)}>
        {userRoleToText(role)}
      </Tag>
    ),
  },
  {
    title: 'Статус',
    dataIndex: 'status',
    key: 'status',
    sorter: (a, b) => a.status - b.status,
    render: (status: UserStatus) => (
      <Tag className={styles.statusTag} color={userStatusToColor(status)}>
        {userStatusToText(status)}
      </Tag>
    ),
  },
];
