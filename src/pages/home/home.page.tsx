import { Card } from 'antd';
import type { FC } from 'react';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { UserRole } from '@/api/types/users.types';
import { Loader } from '@/components/loader';

import { AdminView } from './admin-view/admin-view.component';
import { GuestView } from './guest-view/guest-view.component';
import styles from './home.styles.module.scss';
import { UserView } from './user-view/user-view.component';

const ADMIN_VIEW_ROLES: UserRole[] = [UserRole.Admin, UserRole.Manager];

export const HomePage: FC = () => {
  const { data: currentUser, isLoading } = useCurrentUser();

  if (isLoading) {
    return <Loader />;
  }

  const content = ADMIN_VIEW_ROLES.includes(currentUser?.role as UserRole) ? (
    <AdminView />
  ) : !currentUser ? (
    <GuestView />
  ) : (
    <UserView />
  );

  return (
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <div className={styles.scrollArea}>{content}</div>
    </Card>
  );
};
