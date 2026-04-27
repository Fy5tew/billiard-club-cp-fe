import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  BilliardTableId,
  BilliardTablePhotoId,
} from '@/api/types/billiard-tables.types';

export const useDeleteBilliardTablePhotoById = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (photoId: BilliardTablePhotoId) => {
      return await billiardTablesService.deleteTablePhotoById(id, photoId);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables', id] });
    },
  });
};
