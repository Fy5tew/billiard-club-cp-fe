import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UserId } from '@/api/types/users.types';

export const useUpdateUserPhotoById = (id: UserId) => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async (file: File) => {
      return await usersService.updateUserPhotoById(id, file);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.refetchQueries({ queryKey: ['users', id] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
