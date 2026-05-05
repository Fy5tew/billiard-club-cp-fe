import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export const useDeleteBilliardTableById = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async () => {
      return await billiardTablesService.deleteTableById(id);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables-simplified'] });
      await queryClient.removeQueries({ queryKey: ['tables', id] });
    },
  });
};
