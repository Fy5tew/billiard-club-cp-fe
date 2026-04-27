import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  BilliardTableId,
  ReorderBilliardTablePhotosRequestBody,
} from '@/api/types/billiard-tables.types';

export const useReorderBilliardTablePhotos = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (data: ReorderBilliardTablePhotosRequestBody) => {
      return await billiardTablesService.reorderTablePhotos(id, data);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables', id] });
    },
  });
};
