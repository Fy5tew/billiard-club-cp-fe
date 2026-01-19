import { Layout } from 'antd';
import type { FC } from 'react';
import { Outlet } from 'react-router';

import { Header } from '@/components/header';
import { Navbar } from '@/components/navbar';
import { selectIsLoggedIn, useAuthStore } from '@/store/auth';

import styles from './app.styles.module.scss';

export const AppLayout: FC = () => {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  return (
    <Layout className={styles.appLayout}>
      <Header />
      <Layout>
        {!!isLoggedIn && (
          <Layout.Sider theme="light">
            <Navbar />
          </Layout.Sider>
        )}
        <Outlet />
      </Layout>
    </Layout>
  );
};
