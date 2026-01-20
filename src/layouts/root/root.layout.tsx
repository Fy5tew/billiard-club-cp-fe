import { Layout } from 'antd';
import type { FC } from 'react';
import { Outlet } from 'react-router';

import { RemoveTrailingSlash } from '@/components/remove-trailing-slash';

import styles from './root.styles.module.scss';

export const RootLayout: FC = () => {
  return (
    <RemoveTrailingSlash>
      <Layout className={styles.rootLayout}>
        <Outlet />
      </Layout>
    </RemoveTrailingSlash>
  );
};
