import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useDeleteProfile = () => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await usersService.deleteCurrentUser();
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.removeQueries({ queryKey: ['users', 'current'] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
