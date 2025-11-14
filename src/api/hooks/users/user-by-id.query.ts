import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useUserById = (id: UserId) => {
  const { usersService } = useApi();

  return useQuery({
    queryKey: ['users', id],
    queryFn: async ({ signal }) => {
      return await usersService.getUserById(id, { abortSignal: signal });
    },
  });
};
