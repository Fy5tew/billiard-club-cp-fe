import { Flex, Layout } from 'antd';
import type { FC } from 'react';

import { Logo } from '../logo';
import styles from './header.styles.module.scss';
import { UserMenu } from '../user-menu';

export const Header: FC = () => {
  return (
    <Layout.Header className={styles.header}>
      <Flex align="center" justify="space-between">
        <Logo />
        <UserMenu />
      </Flex>
    </Layout.Header>
  );
};
