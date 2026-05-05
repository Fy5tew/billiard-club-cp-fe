import {
  AppstoreOutlined,
  BarChartOutlined,
  HomeOutlined,
  SolutionOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import type { FC } from 'react';
import { Link, useLocation } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserStatisticsPermissions } from '@/hooks/current-user-statistics-permissions.hook';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

export const Navbar: FC = () => {
  const location = useLocation();
  const { canViewUsers } = useCurrentUserUsersPermissions();
  const { canViewStatistics } = useCurrentUserStatisticsPermissions();
  const { canViewTables } = useCurrentUserBilliardTablesPermissions();
  const { canViewSelfBookings, canViewBookings } =
    useCurrentUserBookingsPermissions();
  const {
    canViewOwnTournamentRegistrations,
    canViewTournamentList,
    canStartTournament,
  } = useCurrentUserTournamentsPermissions();

  const menuItems: ItemType<MenuItemType>[] = [
    {
      key: AppRoute.HOME,
      icon: <HomeOutlined />,
      label: <Link to={AppRoute.HOME}>Главная</Link>,
    },
    canViewTables && {
      key: AppRoute.BILLIARD_TABLES,
      icon: <AppstoreOutlined />,
      label: <Link to={AppRoute.BILLIARD_TABLES}>Столы</Link>,
    },
    canViewBookings && {
      key: AppRoute.BOOKINGS,
      icon: <SolutionOutlined />,
      label: <Link to={AppRoute.BOOKINGS}>Бронирования</Link>,
    },
    canViewTournamentList && {
      key: AppRoute.TOURNAMENTS,
      icon: <TrophyOutlined />,
      label: <Link to={AppRoute.TOURNAMENTS}>Турниры</Link>,
    },
    canViewSelfBookings &&
      !canViewBookings && {
        key: AppRoute.MY_BOOKINGS,
        icon: <SolutionOutlined />,
        label: <Link to={AppRoute.MY_BOOKINGS}>Мои бронирования</Link>,
      },
    canViewOwnTournamentRegistrations &&
      !canStartTournament && {
        key: AppRoute.MY_TOURNAMENT_REGISTRATIONS,
        icon: <TrophyOutlined />,
        label: (
          <Link to={AppRoute.MY_TOURNAMENT_REGISTRATIONS}>Мои турниры</Link>
        ),
      },
    canViewUsers && {
      key: AppRoute.USERS,
      icon: <TeamOutlined />,
      label: <Link to={AppRoute.USERS}>Пользователи</Link>,
    },
    canViewStatistics && {
      key: AppRoute.STATISTICS,
      icon: <BarChartOutlined />,
      label: <Link to={AppRoute.STATISTICS}>Статистика</Link>,
    },
  ].filter((item) => !!item);

  return <Menu items={menuItems} selectedKeys={[location.pathname]} />;
};
