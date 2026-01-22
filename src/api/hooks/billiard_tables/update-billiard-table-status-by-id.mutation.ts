import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  BilliardTableId,
  UpdateBilliardTableStatusRequestBody,
} from '@/api/types/billiard-tables.types';

export const useUpdateBilliardTableStatusById = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateBilliardTableStatusRequestBody) => {
      return await billiardTablesService.updateTableStatusById(id, data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables', id] });
    },
  });
};
