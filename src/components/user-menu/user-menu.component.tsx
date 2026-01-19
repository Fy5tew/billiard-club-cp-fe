import { UserOutlined } from '@ant-design/icons';
import type { FC } from 'react';

import { selectIsLoggedIn, useAuthStore } from '@/store/auth';

import { UserMenuBase } from './user-menu-base';
import { GUEST_MENU, LOGGED_USER_MENU } from './user-menu.constants';

export const UserMenu: FC = () => {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  if (!isLoggedIn) {
    return (
      <UserMenuBase
        items={GUEST_MENU}
        avatar={<UserOutlined />}
        username="Гость"
      />
    );
  }

  return (
    <UserMenuBase
      items={LOGGED_USER_MENU}
      avatar={<UserOutlined />}
      username="Пользователь"
    />
  );
};
