import type { FC } from 'react';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { UserRole } from '@/api/types/users.types';
import { Loader } from '@/components/loader';

import { AdminView } from './admin-view/admin-view.component';
import { UserView } from './user-view/user-view.component';

const ADMIN_VIEW_ROLES: UserRole[] = [UserRole.Admin, UserRole.Manager];

export const HomePage: FC = () => {
  const { data: currentUser, isLoading } = useCurrentUser();

  if (isLoading) {
    return <Loader />;
  }

  if (ADMIN_VIEW_ROLES.includes(currentUser?.role as UserRole)) {
    return <AdminView />;
  }

  return <UserView />;
};
