import {
  LoginOutlined,
  LogoutOutlined,
  UserAddOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { Link } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

export const LOGGED_USER_MENU: ItemType<MenuItemType>[] = [
  {
    key: AppRoute.PROFILE,
    icon: <UserOutlined />,
    label: <Link to={AppRoute.PROFILE}>Профиль</Link>,
  },
  {
    type: 'divider',
  },
  {
    key: AppRoute.LOGOUT,
    icon: <LogoutOutlined />,
    label: <Link to={AppRoute.LOGOUT}>Выйти</Link>,
    danger: true,
  },
];

export const GUEST_MENU: ItemType<MenuItemType>[] = [
  {
    key: AppRoute.LOGIN,
    icon: <LoginOutlined />,
    label: <Link to={AppRoute.LOGIN}>Вход</Link>,
  },
  {
    key: AppRoute.REGISTER,
    icon: <UserAddOutlined />,
    label: <Link to={AppRoute.REGISTER}>Регистрация</Link>,
  },
];
