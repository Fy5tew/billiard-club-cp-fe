import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useUsersSimplified = (enabled = true) => {
  const { usersService } = useApi();

  return useQuery({
    queryKey: ['users-simplified'],
    queryFn: async ({ signal }) => {
      return await usersService.getUsersSimplified({ abortSignal: signal });
    },
    enabled,
  });
};
