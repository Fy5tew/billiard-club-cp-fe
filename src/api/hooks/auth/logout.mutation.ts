import { useMutation } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';

export const useLogout = () => {
  const { authService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await authService.logout();
    },
  });
};
