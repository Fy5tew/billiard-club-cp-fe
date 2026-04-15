import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  TournamentId,
  TournamentRegistrationId,
} from '@/api/types/tournaments.types';

type CancelRegistrationPayload = {
  id: TournamentRegistrationId;
  tournamentId?: TournamentId;
};

export const useCancelTournamentRegistrationById = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({ id }: CancelRegistrationPayload) => {
      return await tournamentsService.cancelRegistration(id);
    },
    onSuccess: async (_, payload) => {
      await queryClient.refetchQueries({ queryKey: ['tournaments'] });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', 'my-registrations'],
      });

      if (payload.tournamentId) {
        await queryClient.refetchQueries({
          queryKey: ['tournaments', payload.tournamentId],
        });
        await queryClient.refetchQueries({
          queryKey: ['tournaments', payload.tournamentId, 'registrations'],
        });
      }
    },
  });
};
