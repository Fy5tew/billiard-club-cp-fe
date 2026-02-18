import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useUpdateProfilePhoto = () => {
  const queryClient = useQueryClient();
  const { usersService } = useApi();

  return useMutation({
    mutationFn: async (file: File) => {
      return await usersService.updateCurrentUserPhoto(file);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
      await queryClient.refetchQueries({ queryKey: ['users', 'current'] });
      await queryClient.removeQueries({ queryKey: ['users-simplified'] });
    },
  });
};
