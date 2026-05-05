import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import { Button, Flex, Layout } from 'antd';
import type { FC } from 'react';

import { Logo } from '../logo';
import { UserMenu } from '../user-menu';
import styles from './header.styles.module.scss';
import type { HeaderProps } from './header.types';

export const Header: FC<HeaderProps> = ({
  isSidebarCollapsed,
  isSidebarToggleVisible,
  onSidebarToggle,
}) => {
  const SidebarToggleIcon = isSidebarCollapsed
    ? MenuUnfoldOutlined
    : MenuFoldOutlined;
  const sidebarToggleLabel = isSidebarCollapsed
    ? 'Развернуть меню'
    : 'Свернуть меню';

  return (
    <Layout.Header className={styles.header}>
      <Flex
        align="center"
        className={styles.headerContent}
        justify="space-between"
      >
        <Flex align="center" className={styles.leftSide} gap="large">
          {isSidebarToggleVisible && (
            <div className={styles.sidebarToggleSlot}>
              <Button
                aria-label={sidebarToggleLabel}
                className={styles.sidebarToggle}
                icon={<SidebarToggleIcon />}
                type="text"
                onClick={onSidebarToggle}
              />
            </div>
          )}
          <Logo />
        </Flex>
        <UserMenu />
      </Flex>
    </Layout.Header>
  );
};
