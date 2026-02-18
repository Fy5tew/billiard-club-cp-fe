import { useMutation } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { ActivateRequestBody } from '@/api/types/auth.types';

export const useActivate = () => {
  const { authService } = useApi();

  return useMutation({
    mutationFn: async (data: ActivateRequestBody) => {
      return await authService.activate(data);
    },
  });
};
