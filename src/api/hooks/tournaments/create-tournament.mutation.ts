import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { CreateTournamentDto } from '@/api/types/tournaments.types';

export const useCreateTournament = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async (data: CreateTournamentDto) => {
      return await tournamentsService.create(data);
    },
    onSuccess: async (tournament) => {
      await queryClient.refetchQueries({ queryKey: ['tournaments'] });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', tournament.id],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', 'my-registrations'],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', tournament.id, 'registrations'],
      });
    },
  });
};
