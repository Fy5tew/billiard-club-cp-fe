import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useDeleteUserPhotoById = (id: UserId) => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await usersService.deleteUserPhotoById(id);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.refetchQueries({ queryKey: ['users', 'current'] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
