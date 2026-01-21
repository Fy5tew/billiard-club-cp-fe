import {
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

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { userRoleToColor } from '@/utils/user-role-to-color.util';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToColor } from '@/utils/user-status-to-color.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import styles from './profile.styles.module.scss';

export const ProfilePage: FC = () => {
  const navigate = useNavigate();
  const { data: user, isPending, isError } = useCurrentUser();

  const handleEditButtonClick = () => {
    void navigate(AppRoute.EDIT_PROFILE);
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong...</h1>;
  }

  const { id, name, surname, email, status, role, photoUrl } = user;

  return (
    <Card className={styles.panel}>
      <Flex vertical gap="large">
        <Space align="center">
          <Typography.Title>Ваш профиль</Typography.Title>
          <Tooltip title="Редактировать информацию">
            <Button size="large" type="text" onClick={handleEditButtonClick}>
              <EditTwoTone />
            </Button>
          </Tooltip>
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
