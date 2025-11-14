import type { FC } from 'react';
import { Navigate, Outlet } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { useAppLogout } from '@/hooks/useAppLogout.hook';
import { selectIsLoggedIn, useAuthStore } from '@/store/auth';

export const PrivateLayout: FC = () => {
  const isLoggedIn = useAuthStore(selectIsLoggedIn);
  const logout = useAppLogout();

  if (!isLoggedIn) {
    return <Navigate to={AppRoute.LOGIN} />;
  }

  return (
    <div>
      <h1>Private</h1>
      <button onClick={logout}>Logout</button>
      <Outlet />
    </div>
  );
};
