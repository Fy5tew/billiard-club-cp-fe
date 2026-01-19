import { Menu } from 'antd';
import type { FC } from 'react';
import { useLocation } from 'react-router';

import { MENU_ITEMS } from './navbar.constants';

export const Navbar: FC = () => {
  const location = useLocation();

  return <Menu items={MENU_ITEMS} selectedKeys={[location.pathname]} />;
};
