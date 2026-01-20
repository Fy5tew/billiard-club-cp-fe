import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useCurrentUser = () => {
  const accessToken = useAuthStore(selectAccessToken);
  const { usersService } = useApi();

  return useQuery({
    queryKey: ['users', 'current'],
    queryFn: async ({ signal }) => {
      return await usersService.getCurrentUser({ abortSignal: signal });
    },
    enabled: !!accessToken,
  });
};
