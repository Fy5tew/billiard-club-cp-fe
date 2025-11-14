import { useMutation } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { LoginRequestBody } from '@/api/types/auth.types';

export const useLogin = () => {
  const { authService } = useApi();

  return useMutation({
    mutationFn: async (data: LoginRequestBody) => {
      return await authService.login(data);
    },
  });
};
