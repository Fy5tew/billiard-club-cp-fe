import { useMemo, type FC, type PropsWithChildren } from 'react';

import { AuthService } from '@/api/services/auth.service';
import { UsersService } from '@/api/services/users.service';

import { useHttpClient } from '../http-client';
import { ApiContext, type ApiContextValue } from './api.context';

export const ApiProvider: FC<PropsWithChildren> = ({ children }) => {
  const { httpClient } = useHttpClient();

  const value: ApiContextValue = useMemo(
    () => ({
      authService: new AuthService(httpClient),
      usersService: new UsersService(httpClient),
    }),
    [httpClient],
  );

  return <ApiContext.Provider value={value}>{children}</ApiContext.Provider>;
};
