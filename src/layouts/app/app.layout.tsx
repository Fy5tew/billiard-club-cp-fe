import { Layout } from 'antd';
import type { FC } from 'react';
import { Outlet } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { Header } from '@/components/header';
import { Loader } from '@/components/loader';
import { Navbar } from '@/components/navbar';

import styles from './app.styles.module.scss';

export const AppLayout: FC = () => {
  const { data: currentUser, isLoading } = useCurrentUser();
  const isLoggedIn = !!currentUser;

  if (isLoading) {
    return (
      <Layout className={styles.appLayout}>
        <Loader size="large" />;
      </Layout>
    );
  }

  return (
    <Layout className={styles.appLayout}>
      <Header />
      <Layout>
        {!!isLoggedIn && (
          <Layout.Sider theme="light">
            <Navbar />
          </Layout.Sider>
        )}
        <Layout.Content className={styles.content}>
          <Outlet />
        </Layout.Content>
      </Layout>
    </Layout>
  );
};
