import type { FC } from 'react';
import { Navigate, Outlet } from 'react-router';

import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { Loader } from '@/components/loader';

import type { PrivateLayoutProps } from './private.types';
import { isAvailableRoute } from './private.utils';

export const PrivateLayout: FC<PrivateLayoutProps> = ({
  guestOnly,
  allowGuest,
  allowedRole,
}) => {
  const { data: currentUser, isLoading } = useCurrentUser();
  const { isAvailable, fallbackRoute } = isAvailableRoute({
    guestOnly,
    allowGuest,
    allowedRole,
    currentUser,
  });

  if (isLoading) {
    return <Loader size="large" />;
  }

  if (!isAvailable) {
    return <Navigate to={fallbackRoute} replace />;
  }

  return <Outlet />;
};
