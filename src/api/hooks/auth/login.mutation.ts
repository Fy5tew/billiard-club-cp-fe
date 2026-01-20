import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { LoginRequestBody } from '@/api/types/auth.types';

export const useLogin = () => {
  const queryClient = useQueryClient();
  const { authService } = useApi();

  return useMutation({
    mutationFn: async (data: LoginRequestBody) => {
      return await authService.login(data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
    },
  });
};
