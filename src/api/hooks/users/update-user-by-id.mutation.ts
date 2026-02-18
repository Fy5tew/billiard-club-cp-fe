import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { UpdateUserRequestBody, UserId } from '@/api/types/users.types';

export const useUpdateUserById = (id: UserId) => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateUserRequestBody) => {
      return await usersService.updateUserById(id, data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.refetchQueries({ queryKey: ['users', id] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
