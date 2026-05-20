import { UserOutlined } from '@ant-design/icons';
import { Avatar, type AvatarProps } from 'antd';
import type { FC, ReactNode } from 'react';

import styles from './user-avatar.styles.module.scss';

type UserAvatarProps = Omit<AvatarProps, 'src' | 'children'> & {
  src?: string | null;
  name?: string | null;
  surname?: string | null;
};

const getInitials = (name?: string | null, surname?: string | null) => {
  const parts = [name, surname].filter(Boolean);

  if (parts.length === 0) {
    return null;
  }

  return parts
    .map((part) => part?.trim().charAt(0).toUpperCase())
    .filter(Boolean)
    .slice(0, 2)
    .join('');
};

export const UserAvatar: FC<UserAvatarProps> = ({
  src,
  name,
  surname,
  className,
  onClick,
  ...avatarProps
}) => {
  const initials = getInitials(name, surname);
  const fallbackContent: ReactNode = initials ? initials : <UserOutlined />;

  return (
    <Avatar
      {...avatarProps}
      src={src ?? undefined}
      icon={src ? undefined : null}
      className={[
        styles.avatar,
        src ? '' : styles.fallback,
        onClick ? styles.clickable : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
    >
      {!src ? fallbackContent : null}
    </Avatar>
  );
};
