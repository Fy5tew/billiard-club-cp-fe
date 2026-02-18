import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useDeleteUserById = (id: UserId) => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await usersService.deleteUserById(id);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.removeQueries({ queryKey: ['users', id] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
