import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { TournamentId } from '@/api/types/tournaments.types';

export const useCompleteTournamentById = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async (id: TournamentId) => {
      return await tournamentsService.complete(id);
    },
    onSuccess: async (_, id) => {
      await queryClient.refetchQueries({ queryKey: ['tournaments'] });
      await queryClient.refetchQueries({ queryKey: ['tournaments', id] });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', 'my-registrations'],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', id, 'registrations'],
      });
    },
  });
};
