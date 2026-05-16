import {
  AppstoreOutlined,
  BarChartOutlined,
  CarryOutOutlined,
  HomeOutlined,
  ReadOutlined,
  SolutionOutlined,
  TeamOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { Menu, Tooltip } from 'antd';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import type { FC } from 'react';
import { Link, useLocation } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserNewsPermissions } from '@/hooks/current-user-news-permissions.hook';
import { useCurrentUserStatisticsPermissions } from '@/hooks/current-user-statistics-permissions.hook';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';

import styles from './navbar.styles.module.scss';
import type { NavbarItem, NavbarProps } from './navbar.types';
import { getCollapsedNavItemClassName } from './navbar.utils';

export const Navbar: FC<NavbarProps> = ({ isCollapsed }) => {
  const location = useLocation();
  const { canViewUsers } = useCurrentUserUsersPermissions();
  const { canViewStatistics } = useCurrentUserStatisticsPermissions();
  const { canViewNews } = useCurrentUserNewsPermissions();
  const { canViewTables } = useCurrentUserBilliardTablesPermissions();
  const { canViewSelfBookings, canViewBookings } =
    useCurrentUserBookingsPermissions();
  const {
    canViewOwnTournamentRegistrations,
    canViewTournamentList,
    canStartTournament,
  } = useCurrentUserTournamentsPermissions();

  const availableNavbarItems: Array<NavbarItem | false> = [
    {
      key: AppRoute.HOME,
      icon: <HomeOutlined />,
      label: 'Главная',
      path: AppRoute.HOME,
    },
    canViewTables && {
      key: AppRoute.BILLIARD_TABLES,
      icon: <AppstoreOutlined />,
      label: 'Столы',
      path: AppRoute.BILLIARD_TABLES,
    },
    canViewBookings && {
      key: AppRoute.BOOKINGS,
      icon: <SolutionOutlined />,
      label: 'Бронирования',
      path: AppRoute.BOOKINGS,
    },
    canViewTournamentList && {
      key: AppRoute.TOURNAMENTS,
      icon: <TrophyOutlined />,
      label: 'Турниры',
      path: AppRoute.TOURNAMENTS,
    },
    canViewNews && {
      key: AppRoute.NEWS,
      icon: <ReadOutlined />,
      label: 'Новости',
      path: AppRoute.NEWS,
    },
    canViewSelfBookings &&
      !canViewBookings && {
        key: AppRoute.MY_BOOKINGS,
        icon: <SolutionOutlined />,
        label: 'Мои бронирования',
        path: AppRoute.MY_BOOKINGS,
      },
    canViewOwnTournamentRegistrations &&
      !canStartTournament && {
        key: AppRoute.MY_TOURNAMENT_REGISTRATIONS,
        icon: <CarryOutOutlined />,
        label: 'Мои турниры',
        path: AppRoute.MY_TOURNAMENT_REGISTRATIONS,
      },
    canViewUsers && {
      key: AppRoute.USERS,
      icon: <TeamOutlined />,
      label: 'Пользователи',
      path: AppRoute.USERS,
    },
    canViewStatistics && {
      key: AppRoute.STATISTICS,
      icon: <BarChartOutlined />,
      label: 'Статистика',
      path: AppRoute.STATISTICS,
    },
  ];
  const navbarItems = availableNavbarItems.filter(
    (item): item is NavbarItem => !!item,
  );

  const menuItems: ItemType<MenuItemType>[] = navbarItems.map((item) => ({
    key: item.key,
    icon: item.icon,
    label: <Link to={item.path}>{item.label}</Link>,
  }));
  const expandedNavClassName = isCollapsed
    ? `${styles.expandedNav} ${styles.navHidden}`
    : `${styles.expandedNav} ${styles.navVisible}`;
  const collapsedNavClassName = isCollapsed
    ? `${styles.collapsedNav} ${styles.navVisible}`
    : `${styles.collapsedNav} ${styles.navHidden}`;

  const collapsedItems = navbarItems.map((item) => {
    const isActive = location.pathname === item.path;
    const itemClassName = getCollapsedNavItemClassName(isActive);

    return (
      <Tooltip key={item.key} placement="right" title={item.label}>
        <Link aria-label={item.label} className={itemClassName} to={item.path}>
          {item.icon}
        </Link>
      </Tooltip>
    );
  });

  return (
    <nav className={styles.navbar}>
      <div className={expandedNavClassName}>
        <Menu
          className={styles.menu}
          items={menuItems}
          mode="inline"
          selectedKeys={[location.pathname]}
        />
      </div>
      <div className={collapsedNavClassName}>{collapsedItems}</div>
    </nav>
  );
};
