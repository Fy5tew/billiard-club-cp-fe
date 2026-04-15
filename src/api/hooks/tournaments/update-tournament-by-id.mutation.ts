import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  TournamentId,
  UpdateTournamentDto,
} from '@/api/types/tournaments.types';

export const useUpdateTournamentById = (id: TournamentId) => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async (data: UpdateTournamentDto) => {
      return await tournamentsService.update(id, data);
    },
    onSuccess: async () => {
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
