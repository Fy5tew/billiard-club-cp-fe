import { Layout } from 'antd';
import { type FC, useState } from 'react';
import { Outlet } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { Header } from '@/components/header';
import { Loader } from '@/components/loader';
import { Navbar } from '@/components/navbar';

import { COLLAPSED_SIDEBAR_WIDTH, SIDEBAR_WIDTH } from './app.constants';
import styles from './app.styles.module.scss';
import {
  getStoredSidebarCollapsed,
  setStoredSidebarCollapsed,
} from './app.utils';

export const AppLayout: FC = () => {
  const { data: currentUser, isLoading } = useCurrentUser();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(
    getStoredSidebarCollapsed,
  );
  const isLoggedIn = !!currentUser;
  const sidebarClassName = isSidebarCollapsed
    ? `${styles.sidebar} ${styles.collapsedSidebar}`
    : styles.sidebar;

  const handleSidebarToggle = () => {
    setIsSidebarCollapsed((isCollapsed) => {
      const nextIsCollapsed = !isCollapsed;

      setStoredSidebarCollapsed(nextIsCollapsed);

      return nextIsCollapsed;
    });
  };

  if (isLoading) {
    return (
      <Layout className={styles.appLayout}>
        <Loader size="large" />;
      </Layout>
    );
  }

  return (
    <Layout className={styles.appLayout}>
      <Header
        isSidebarCollapsed={isSidebarCollapsed}
        isSidebarToggleVisible={isLoggedIn}
        onSidebarToggle={handleSidebarToggle}
      />
      <Layout>
        {!!isLoggedIn && (
          <Layout.Sider
            className={sidebarClassName}
            collapsed={isSidebarCollapsed}
            collapsedWidth={COLLAPSED_SIDEBAR_WIDTH}
            theme="light"
            trigger={null}
            width={SIDEBAR_WIDTH}
          >
            <Navbar isCollapsed={isSidebarCollapsed} />
          </Layout.Sider>
        )}
        <Layout.Content className={styles.content}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};
