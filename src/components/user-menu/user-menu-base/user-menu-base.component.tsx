import { Avatar, Dropdown, Space, Typography } from 'antd';
import type { FC } from 'react';

import styles from './user-menu-base.styles.module.scss';
import type { UserMenuBaseProps } from './user-menu-base.types';

export const UserMenuBase: FC<UserMenuBaseProps> = ({
  items,
  avatar,
  username,
}) => {
  return (
    <Dropdown menu={{ items }} trigger={['click']}>
      <Space className={styles.infoWrapper}>
        <Avatar icon={avatar} />
        <Typography.Text>{username}</Typography.Text>
      </Space>
    </Dropdown>
  );
};
