import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UsersQueryParams } from '@/api/types/users.types';

export const useUsers = (params: UsersQueryParams = {}) => {
  const { usersService } = useApi();

  return useQuery({
    queryKey: ['users', 'list', params],
    queryFn: async ({ signal }) => {
      return await usersService.getUsers(params, { abortSignal: signal });
    },
  });
};
