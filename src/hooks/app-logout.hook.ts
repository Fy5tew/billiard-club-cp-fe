import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';

import { useLogout } from '@/api/hooks/auth';
import { selectResetAuth, useAuthStore } from '@/store/auth';

export const useAppLogout = () => {
  const queryClient = useQueryClient();
  const { mutateAsync: serverLogout } = useLogout();
  const clientLogout = useAuthStore(selectResetAuth);

  const logout = useCallback(async () => {
    await serverLogout();
    clientLogout();
    queryClient.clear();
  }, [queryClient, serverLogout, clientLogout]);

  return logout;
};
