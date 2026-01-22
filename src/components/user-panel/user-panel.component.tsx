import {
  DeleteTwoTone,
  EditTwoTone,
  IdcardTwoTone,
  InfoCircleTwoTone,
  MailTwoTone,
  TagTwoTone,
  UserOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Card,
  Flex,
  Space,
  Tag,
  theme,
  Tooltip,
  Typography,
} from 'antd';
import type { FC } from 'react';

import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import styles from './user-panel.styles.module.scss';
import { type UserPanelProps } from './user-panel.types';

export const UserPanel: FC<UserPanelProps> = ({
  title,
  user,
  canEdit,
  canDelete,
  onEdit,
  onDelete,
}) => {
  const { token } = theme.useToken();

  const { id, name, surname, email, status, role, photoUrl } = user;

  return (
    <Card className={styles.panel}>
      <Flex vertical gap="large">
        <Space align="center">
          <Typography.Title>{title}</Typography.Title>
          {canEdit && (
            <Tooltip title="Редактировать информацию">
              <Button size="large" type="text" onClick={onEdit}>
                <EditTwoTone />
              </Button>
            </Tooltip>
          )}
          {canDelete && (
            <Tooltip title="Удалить аккаунт">
              <Button danger size="large" type="text" onClick={onDelete}>
                <DeleteTwoTone twoToneColor={token.colorError} />
              </Button>
            </Tooltip>
          )}
        </Space>
        <Space align="center" size="large">
          <Avatar src={photoUrl} icon={<UserOutlined />} size={96} />
          <Typography.Title>
            {name} {surname}
          </Typography.Title>
        </Space>
        <Space align="center">
          <TagTwoTone />
          <Typography.Text strong>ID пользователя:</Typography.Text>
          <Typography.Text code copyable>
            {id}
          </Typography.Text>
        </Space>
        <Space align="center">
          <MailTwoTone />
          <Typography.Text strong>Email:</Typography.Text>
          <Typography.Text copyable>{email}</Typography.Text>
        </Space>
        <Space align="center">
          <IdcardTwoTone />
          <Typography.Text strong>Роль:</Typography.Text>
          <Tag color={userRoleToColor(role)}>{userRoleToText(role)}</Tag>
        </Space>
        <Space align="center">
          <InfoCircleTwoTone />
          <Typography.Text strong>Статус:</Typography.Text>
          <Tag color={userStatusToColor(status)}>
            {userStatusToText(status)}
          </Tag>
        </Space>
      </Flex>
    </Card>
  );
};
