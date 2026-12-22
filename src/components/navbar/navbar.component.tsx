import {
  AppstoreOutlined,
  BarChartOutlined,
  CarryOutOutlined,
  HomeOutlined,
  LoginOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ReadOutlined,
  SolutionOutlined,
  TagOutlined,
  TeamOutlined,
  TrophyOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { Button, Menu, notification, Tooltip } from 'antd';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import type { FC, ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useBackendVersion } from '@/api/hooks/version/version.query';
import { Logo } from '@/components/logo';
import { UserAvatar } from '@/components/user-avatar';
import { Config } from '@/config/env.config';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useCurrentUserBookingsPermissions } from '@/hooks/current-user-bookings-permissions.hook';
import { useCurrentUserNewsPermissions } from '@/hooks/current-user-news-permissions.hook';
import { useCurrentUserStatisticsPermissions } from '@/hooks/current-user-statistics-permissions.hook';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { useCurrentUserUsersPermissions } from '@/hooks/current-user-users-permissions.hook';
import { copyText } from '@/utils/copy-text.util';

import styles from './navbar.styles.module.scss';
import type { NavbarItem, NavbarProps } from './navbar.types';
import {
  getActiveNavbarItemKey,
  getCollapsedNavItemClassName,
} from './navbar.utils';

const Versions = ({ isCollapsed }: Pick<NavbarProps, 'isCollapsed'>) => {
  const { data, isPending, isFetching, isError } = useBackendVersion();
  const loading = isPending || isFetching;
  const backendVersion = isError ? null : data;

  const frontend = `WEB: ${Config.BUILD_VERSION}`;
  const backend = `API: ${loading ? '…' : (backendVersion ?? 'Unknown')}`;
  const text = `${frontend}\n${backend}`;

  const copyVersions = async () => {
    if (loading) return;

    try {
      await copyText(text);
      notification.success({ message: 'Версии скопированы', duration: 2 });
    } catch {
      notification.error({ message: 'Не удалось скопировать версии' });
    }
  };

  const button = (
    <button
      aria-disabled={loading}
      aria-label="Скопировать версии"
      className={styles.versionButton}
      type="button"
      onClick={copyVersions}
    >
      <TagOutlined />
      {!isCollapsed && (
        <span className={styles.versions}>
          <span>{frontend}</span>
          <span>{backend}</span>
        </span>
      )}
    </button>
  );

  if (!isCollapsed) return button;

  return (
    <Tooltip
      placement="right"
      trigger={['hover', 'focus']}
      title={
        <button
          type="button"
          className={styles.versionTooltip}
          disabled={loading}
          onClick={copyVersions}
        >
          {text}
        </button>
      }
    >
      {button}
    </Tooltip>
  );
};

export const Navbar: FC<NavbarProps> = ({ isCollapsed, onToggleSidebar }) => {
  const location = useLocation();
  const { data: currentUser } = useCurrentUser();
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

  const sidebarToggleLabel = isCollapsed ? 'Развернуть меню' : 'Свернуть меню';
  const SidebarToggleIcon = isCollapsed ? MenuUnfoldOutlined : MenuFoldOutlined;
  const renderNavIcon = (icon: ReactNode) => (
    <span className={styles.navIcon}>{icon}</span>
  );

  const primaryItems: NavbarItem[] = [
    {
      key: AppRoute.HOME,
      icon: renderNavIcon(<HomeOutlined />),
      label: 'Главная',
      path: AppRoute.HOME,
    },
    ...(canViewTables
      ? [
          {
            key: AppRoute.BILLIARD_TABLES,
            icon: renderNavIcon(<AppstoreOutlined />),
            label: 'Столы',
            path: AppRoute.BILLIARD_TABLES,
          },
        ]
      : []),
    ...(canViewTournamentList
      ? [
          {
            key: AppRoute.TOURNAMENTS,
            icon: renderNavIcon(<TrophyOutlined />),
            label: 'Турниры',
            path: AppRoute.TOURNAMENTS,
          },
        ]
      : []),
    ...(canViewNews
      ? [
          {
            key: AppRoute.NEWS,
            icon: renderNavIcon(<ReadOutlined />),
            label: 'Новости',
            path: AppRoute.NEWS,
          },
        ]
      : []),
  ];

  const middleItems: NavbarItem[] = [
    ...(canViewBookings
      ? [
          {
            key: AppRoute.BOOKINGS,
            icon: renderNavIcon(<SolutionOutlined />),
            label: 'Бронирования',
            path: AppRoute.BOOKINGS,
          },
        ]
      : []),
    ...(canViewUsers
      ? [
          {
            key: AppRoute.USERS,
            icon: renderNavIcon(<TeamOutlined />),
            label: 'Пользователи',
            path: AppRoute.USERS,
          },
        ]
      : []),
    ...(canViewStatistics
      ? [
          {
            key: AppRoute.STATISTICS,
            icon: renderNavIcon(<BarChartOutlined />),
            label: 'Статистика',
            path: AppRoute.STATISTICS,
          },
        ]
      : []),
  ];

  const personalItems: NavbarItem[] = [
    ...(canViewSelfBookings && !canViewBookings
      ? [
          {
            key: AppRoute.MY_BOOKINGS,
            icon: renderNavIcon(<SolutionOutlined />),
            label: 'Мои бронирования',
            path: AppRoute.MY_BOOKINGS,
          },
        ]
      : []),
    ...(canViewOwnTournamentRegistrations && !canStartTournament
      ? [
          {
            key: AppRoute.MY_TOURNAMENT_REGISTRATIONS,
            icon: renderNavIcon(<CarryOutOutlined />),
            label: 'Мои турниры',
            path: AppRoute.MY_TOURNAMENT_REGISTRATIONS,
          },
        ]
      : []),
  ];

  const profileItem: NavbarItem | null = currentUser
    ? {
        key: AppRoute.PROFILE,
        icon: renderNavIcon(
          <UserAvatar
            className={styles.profileAvatar}
            size={35}
            src={currentUser.photoUrl}
            name={currentUser.name}
            surname={currentUser.surname}
          />,
        ),
        tooltipLabel: 'Профиль',
        label: currentUser.name,
        path: AppRoute.PROFILE,
      }
    : null;

  const authItems: NavbarItem[] = currentUser
    ? [
        {
          key: AppRoute.LOGOUT,
          icon: renderNavIcon(<LogoutOutlined />),
          label: 'Выйти',
          path: AppRoute.LOGOUT,
          danger: true,
        },
      ]
    : [
        {
          key: AppRoute.LOGIN,
          icon: renderNavIcon(<LoginOutlined />),
          label: 'Вход',
          path: AppRoute.LOGIN,
        },
        {
          key: AppRoute.REGISTER,
          icon: renderNavIcon(<UserAddOutlined />),
          label: 'Регистрация',
          path: AppRoute.REGISTER,
        },
      ];

  const allItems = [
    ...primaryItems,
    ...middleItems,
    ...personalItems,
    ...(profileItem ? [profileItem] : []),
    ...authItems,
  ];
  const activeItemKey = getActiveNavbarItemKey(location.pathname, allItems);

  const renderExpandedMenu = (items: NavbarItem[]) => {
    const menuItems: ItemType<MenuItemType>[] = items.map((item) => ({
      key: item.key,
      className:
        item.key === AppRoute.PROFILE ? styles.profileMenuItem : undefined,
      icon: item.icon,
      danger: item.danger,
      label: <Link to={item.path}>{item.label}</Link>,
    }));

    return (
      <Menu
        className={styles.menu}
        items={menuItems}
        mode="inline"
        selectedKeys={activeItemKey ? [activeItemKey] : []}
      />
    );
  };

  const renderCollapsedItems = (items: NavbarItem[]) => {
    return items.map((item) => {
      const isActive = item.key === activeItemKey;
      const itemClassName = item.danger
        ? `${getCollapsedNavItemClassName(isActive)} ${styles.collapsedDangerItem}`
        : getCollapsedNavItemClassName(isActive);

      return (
        <Tooltip
          key={item.key}
          placement="right"
          title={item.tooltipLabel ?? item.label}
        >
          <Link
            aria-label={item.tooltipLabel ?? item.label}
            className={itemClassName}
            data-danger={item.danger}
            to={item.path}
          >
            {item.icon}
          </Link>
        </Tooltip>
      );
    });
  };

  return (
    <nav
      className={`${styles.navbar} ${isCollapsed ? styles.navbarCollapsed : styles.navbarExpanded}`}
    >
      <div className={styles.topSection}>
        <div className={styles.topItem}>
          <Button
            aria-label={sidebarToggleLabel}
            className={styles.toggleButton}
            icon={renderNavIcon(<SidebarToggleIcon />)}
            type="text"
            onClick={onToggleSidebar}
          />
        </div>
        <div className={styles.topItem}>
          <div className={styles.logoWrap}>
            <Logo isCollapsed={isCollapsed} />
          </div>
        </div>
        <div className={styles.sectionDivider} />
      </div>

      <div className={styles.body}>
        <div className={styles.mainSection}>
          {isCollapsed
            ? renderCollapsedItems(primaryItems)
            : renderExpandedMenu(primaryItems)}

          {middleItems.length > 0 && (
            <>
              <div className={styles.sectionDivider} />
              {isCollapsed
                ? renderCollapsedItems(middleItems)
                : renderExpandedMenu(middleItems)}
            </>
          )}
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.sectionDivider} />

          {personalItems.length > 0 &&
            (isCollapsed
              ? renderCollapsedItems(personalItems)
              : renderExpandedMenu(personalItems))}

          {personalItems.length > 0 &&
            (profileItem || authItems.length > 0) && (
              <div className={styles.sectionDivider} />
            )}

          {profileItem &&
            (isCollapsed
              ? renderCollapsedItems([profileItem])
              : renderExpandedMenu([profileItem]))}

          {isCollapsed
            ? renderCollapsedItems(authItems)
            : renderExpandedMenu(authItems)}

          {Config.SHOW_VERSIONS && <Versions isCollapsed={isCollapsed} />}
        </div>
      </div>
    </nav>
  );
};
