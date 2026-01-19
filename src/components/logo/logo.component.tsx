import { Space, Typography } from 'antd';
import type { FC } from 'react';
import { Link } from 'react-router';

import logoSrc from '@/assets/images/logo.png';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './logo.styles.module.scss';

export const Logo: FC = () => {
  return (
    <Link to={AppRoute.HOME}>
      <Space>
        <img className={styles.image} src={logoSrc} />
        <Typography.Title className={styles.title}>bccp</Typography.Title>
      </Space>
    </Link>
  );
};
