import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useUsers = () => {
  const { usersService } = useApi();

  return useQuery({
    queryKey: ['users'],
    queryFn: async ({ signal }) => {
      return await usersService.getUsers({ abortSignal: signal });
    },
  });
};
