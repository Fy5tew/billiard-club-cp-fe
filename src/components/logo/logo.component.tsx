import { Typography } from 'antd';
import type { FC } from 'react';

import logoSrc from '@/assets/images/logo.png';

import styles from './logo.styles.module.scss';

type LogoProps = {
  isCollapsed?: boolean;
};

export const Logo: FC<LogoProps> = ({ isCollapsed = false }) => {
  return (
    <div
      className={`${styles.logo} ${isCollapsed ? styles.logoCollapsed : styles.logoExpanded}`}
    >
      <div className={styles.imageWrap}>
        <img alt="bccp" className={styles.image} src={logoSrc} />
      </div>
      <Typography.Title
        className={`${styles.title} ${isCollapsed ? styles.titleCollapsed : styles.titleExpanded}`}
      >
        bccp
      </Typography.Title>
    </div>
  );
};
