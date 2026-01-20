import { UserOutlined } from '@ant-design/icons';
import { Avatar, Button, Dropdown, Space, Typography } from 'antd';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { AppRoute } from '@/constants/app-route.constants';

import { LOGGED_USER_MENU } from './user-menu.constants';
import styles from './user-menu.styles.module.scss';

export const UserMenu: FC = () => {
  const navigate = useNavigate();
  const { data: currentUser } = useCurrentUser();

  const isLoggedIn = !!currentUser;

  const handleLoginButtonClick = async () => {
    await navigate(AppRoute.LOGIN);
  };

  if (!isLoggedIn) {
    return (
      <Button type="primary" onClick={handleLoginButtonClick}>
        <UserOutlined />
        Войти
      </Button>
    );
  }

  const { name, surname, photoUrl } = currentUser;

  return (
    <Dropdown menu={{ items: LOGGED_USER_MENU }} trigger={['click']}>
      <Space className={styles.infoWrapper}>
        <Avatar src={photoUrl} icon={<UserOutlined />} />
        <Typography.Text>
          {name} {surname}
        </Typography.Text>
      </Space>
    </Dropdown>
  );
};
