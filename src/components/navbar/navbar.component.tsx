import {
  AppstoreOutlined,
  HomeFilled,
  SolutionOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import type { FC } from 'react';
import { useLocation } from 'react-router';
import { Link } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

export const Navbar: FC = () => {
  const location = useLocation();
  const { canViewUsers } = useCurrentUserUsersPermissions();
  const { canViewTables } = useCurrentUserBilliardTablesPermissions();
  const { canViewSelfBookings, canViewBookings } =
    useCurrentUserBookingsPermissions();

  const menuItems: ItemType<MenuItemType>[] = [
    {
      key: AppRoute.HOME,
      icon: <HomeFilled />,
      label: <Link to={AppRoute.HOME}>Главная</Link>,
    },
    canViewTables && {
      key: AppRoute.BILLIARD_TABLES,
      icon: <AppstoreOutlined />,
      label: <Link to={AppRoute.BILLIARD_TABLES}>Столы</Link>,
    },
    canViewSelfBookings &&
      !canViewBookings && {
        key: AppRoute.MY_BOOKINGS,
        icon: <SolutionOutlined />,
        label: <Link to={AppRoute.MY_BOOKINGS}>Мои Бронирования</Link>,
      },
    canViewBookings && {
      key: AppRoute.BOOKINGS,
      icon: <SolutionOutlined />,
      label: <Link to={AppRoute.BOOKINGS}>Бронирования</Link>,
    },
    canViewUsers && {
      key: AppRoute.USERS,
      icon: <TeamOutlined />,
      label: <Link to={AppRoute.USERS}>Пользователи</Link>,
    },
  ].filter((item) => !!item);

  return <Menu items={menuItems} selectedKeys={[location.pathname]} />;
};
