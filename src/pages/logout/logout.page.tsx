import { useEffect, type FC } from 'react';
import { useNavigate } from 'react-router';

import { Loader } from '@/components/loader';
import { AppRoute } from '@/constants/app-route.constants';
import { useAppLogout } from '@/hooks/useAppLogout.hook';

export const LogoutPage: FC = () => {
  const navigate = useNavigate();
  const logout = useAppLogout();

  useEffect(() => {
    void logout();
    void navigate(AppRoute.HOME, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <Loader size="large" />;
};
