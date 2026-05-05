import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  BilliardTableId,
  UpdateBilliardTableRequestBody,
} from '@/api/types/billiard-tables.types';

export const useUpdateBilliardTableById = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateBilliardTableRequestBody) => {
      return await billiardTablesService.updateTableById(id, data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables-simplified'] });
      await queryClient.refetchQueries({ queryKey: ['tables', id] });
    },
  });
};
