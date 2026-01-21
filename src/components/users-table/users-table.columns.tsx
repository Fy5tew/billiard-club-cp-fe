import { UserOutlined } from '@ant-design/icons';
import { Avatar, Tag, type TableColumnsType } from 'antd';

import type {
  UserResponseBody,
  UserRole,
  UserStatus,
} from '@/api/types/users.types';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

export const usersColumns: TableColumnsType<UserResponseBody> = [
  {
    title: 'Фото',
    dataIndex: 'photoUrl',
    key: 'photo',
    render: (url: string) => <Avatar src={url} icon={<UserOutlined />} />,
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
      <Tag color={userRoleToColor(role)}>{userRoleToText(role)}</Tag>
    ),
  },
  {
    title: 'Статус',
    dataIndex: 'status',
    key: 'status',
    sorter: (a, b) => a.status - b.status,
    render: (status: UserStatus) => (
      <Tag color={userStatusToColor(status)}>{userStatusToText(status)}</Tag>
    ),
  },
];
