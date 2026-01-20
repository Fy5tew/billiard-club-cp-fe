import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { RegisterRequestBody } from '@/api/types/auth.types';

export const useRegister = () => {
  const queryClient = useQueryClient();
  const { authService } = useApi();

  return useMutation({
    mutationFn: async (data: RegisterRequestBody) => {
      return authService.register(data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['users'] });
    },
  });
};
