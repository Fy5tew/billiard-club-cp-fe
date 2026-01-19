import type { FC } from 'react';
import { Navigate, Outlet } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { selectIsLoggedIn, useAuthStore } from '@/store/auth';

import type { PrivateLayoutProps } from './private.types';
import { isAvailableRoute } from './private.utils';

export const PrivateLayout: FC<PrivateLayoutProps> = ({
  allowGuest,
  guestOnly,
}) => {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);

  const hasAccess = isAvailableRoute({ isLoggedIn, allowGuest, guestOnly });

  if (!hasAccess) {
    if (guestOnly) {
      return <Navigate to={AppRoute.HOME} />;
    }
    return <Navigate to={AppRoute.LOGIN} />;
  }

  return <Outlet />;
};
