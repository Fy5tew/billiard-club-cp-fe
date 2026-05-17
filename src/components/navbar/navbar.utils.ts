import styles from './navbar.styles.module.scss';
import type { NavbarItem } from './navbar.types';

export const getCollapsedNavItemClassName = (isActive: boolean): string => {
  return isActive
    ? `${styles.collapsedItem} ${styles.collapsedItemActive}`
    : styles.collapsedItem;
};

const isItemMatchedByPath = (pathname: string, path: string): boolean => {
  if (path === '/') {
    return pathname === path;
  }

  return pathname === path || pathname.startsWith(`${path}/`);
};

export const getActiveNavbarItemKey = (
  pathname: string,
  items: NavbarItem[],
): string | undefined => {
  return items
    .filter((item) => isItemMatchedByPath(pathname, item.path))
    .sort((left, right) => right.path.length - left.path.length)[0]?.key;
};
