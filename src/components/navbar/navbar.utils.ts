import styles from './navbar.styles.module.scss';

export const getCollapsedNavItemClassName = (isActive: boolean): string => {
  return isActive
    ? `${styles.collapsedItem} ${styles.collapsedItemActive}`
    : styles.collapsedItem;
};
