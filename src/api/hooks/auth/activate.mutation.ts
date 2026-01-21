import { useMutation } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { ActivateRequestBody } from '@/api/types/auth.types';

export const useActivate = () => {
  const { authService } = useApi();

  return useMutation({
    mutationFn: async (data: ActivateRequestBody) => {
      return await authService.activate(data);
    },
    onMutate: () => console.log('Запрос начался'),
    onSuccess: () => console.log('Успех!'),
    onError: (err) => console.error('Ошибка в мутации:', err),
    onSettled: () => console.log('Запрос завершен (любой итог)'),
  });
};
