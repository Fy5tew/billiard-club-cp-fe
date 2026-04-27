import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { BilliardTableId } from '@/api/types/billiard-tables.types';

export const useUploadBilliardTablePhotos = (id: BilliardTableId) => {
  const queryClient = useQueryClient();
  const { billiardTablesService } = useApi();

  return useMutation({
    mutationFn: async (files: File[]) => {
      return await billiardTablesService.uploadTablePhotos(id, files);
    },
    onSuccess: async () => {
      await queryClient.refetchQueries({ queryKey: ['tables'] });
      await queryClient.refetchQueries({ queryKey: ['tables', id] });
    },
  });
};
