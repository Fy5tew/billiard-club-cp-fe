import {
  AppstoreOutlined,
  HomeFilled,
  SolutionOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import { Link } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';

export const MENU_ITEMS: ItemType<MenuItemType>[] = [
  {
    key: AppRoute.HOME,
    icon: <HomeFilled />,
    label: <Link to={AppRoute.HOME}>Главная</Link>,
  },
  {
    key: AppRoute.BOOKINGS,
    icon: <SolutionOutlined />,
    label: <Link to={AppRoute.BOOKINGS}>Заявки</Link>,
  },
  {
    key: AppRoute.BILLIARD_TABLES,
    icon: <AppstoreOutlined />,
    label: <Link to={AppRoute.BILLIARD_TABLES}>Столы</Link>,
  },
  {
    key: AppRoute.USERS,
    icon: <TeamOutlined />,
    label: <Link to={AppRoute.USERS}>Пользователи</Link>,
  },
];
