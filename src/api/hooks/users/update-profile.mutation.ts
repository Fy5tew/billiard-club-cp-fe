import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UpdateProfileRequestBody } from '@/api/types/users.types';

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateProfileRequestBody) => {
      return await usersService.updateCurrentUser(data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.refetchQueries({ queryKey: ['users', 'current'] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
