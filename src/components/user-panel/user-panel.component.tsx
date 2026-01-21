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
  Tooltip,
  Typography,
} from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import { useUserPanelMode } from './user-panel-mode.hook';
import styles from './user-panel.styles.module.scss';
import { UserPanelMode, type UserPanelProps } from './user-panel.types';

export const UserPanel: FC<UserPanelProps> = ({ user }) => {
  const navigate = useNavigate();

  const { mode, canEdit, canDelete } = useUserPanelMode(user);

  const handleEditButtonClick = () => {
    if (mode === UserPanelMode.CurrentUser) {
      void navigate(AppRoute.EDIT_PROFILE);
    } else {
      void navigate(AppRoute.EDIT_USER.replace(':id', user.id));
    }
  };

  const { id, name, surname, email, status, role, photoUrl } = user;
  const title =
    mode === UserPanelMode.CurrentUser ? 'Ваш профиль' : 'Профиль пользователя';

  return (
    <Card className={styles.panel}>
      <Flex vertical gap="large">
        <Space align="center">
          <Typography.Title>{title}</Typography.Title>
          {canEdit && (
            <Tooltip title="Редактировать информацию">
              <Button size="large" type="text" onClick={handleEditButtonClick}>
                <EditTwoTone />
              </Button>
            </Tooltip>
          )}
          {canDelete && (
            <Tooltip title="Удалить аккаунт">
              <Button size="large" type="text" onClick={handleEditButtonClick}>
                <DeleteTwoTone />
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
          <Typography.Text>ID:</Typography.Text>
          <Typography.Text code copyable>
            {id}
          </Typography.Text>
        </Space>
        <Space align="center">
          <MailTwoTone />
          <Typography.Text>Email:</Typography.Text>
          <Typography.Text copyable>{email}</Typography.Text>
        </Space>
        <Space align="center">
          <IdcardTwoTone />
          <Typography.Text>Роль:</Typography.Text>
          <Tag color={userRoleToColor(role)}>{userRoleToText(role)}</Tag>
        </Space>
        <Space align="center">
          <InfoCircleTwoTone />
          <Typography.Text>Статус:</Typography.Text>
          <Tag color={userStatusToColor(status)}>
            {userStatusToText(status)}
          </Tag>
        </Space>
      </Flex>
    </Card>
  );
};
