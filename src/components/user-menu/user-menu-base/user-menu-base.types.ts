import type { ItemType, MenuItemType } from 'antd/es/menu/interface';
import type { ReactNode } from 'react';

export type UserMenuBaseProps = {
  items: ItemType<MenuItemType>[];
  avatar: ReactNode;
  username: string;
};
