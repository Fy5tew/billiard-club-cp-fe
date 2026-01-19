import { Flex, Typography } from 'antd';
import { useEffect, type FC } from 'react';
import { useNavigate } from 'react-router';

import { AppRoute } from '@/constants/app-route.constants';
import { useAppLogout } from '@/hooks/useAppLogout.hook';

export const LogoutPage: FC = () => {
  const navigate = useNavigate();
  const logout = useAppLogout();

  useEffect(() => {
    void (async () => {
      await logout();
      await navigate(AppRoute.HOME);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Flex align="center" justify="center">
      <Typography.Text>Выполняется выход...</Typography.Text>
    </Flex>
  );
};
