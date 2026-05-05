import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { CreateBilliardTableRequestBody } from '@/api/types/billiard-tables.types';

export const useCreateBilliardTable = () => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (data: CreateBilliardTableRequestBody) => {
      return await billiardTablesService.createTable(data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables-simplified'] });
    },
  });
};
