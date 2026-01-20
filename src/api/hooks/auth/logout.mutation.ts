import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useLogout = () => {
  const queryClient = useQueryClient();
  const { authService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await authService.logout();
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
    },
  });
};
