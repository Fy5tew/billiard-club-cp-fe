import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  TournamentId,
  TournamentRegistrationId,
} from '@/api/types/tournaments.types';

type RegistrationActionPayload = {
  id: TournamentRegistrationId;
  tournamentId: TournamentId;
};

export const useApproveTournamentRegistrationById = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({ id }: RegistrationActionPayload) => {
      return await tournamentsService.approveRegistration(id);
    },
    onSuccess: async (_, payload) => {
      await queryClient.refetchQueries({ queryKey: ['tournaments'] });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', 'my-registrations'],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', payload.tournamentId],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', payload.tournamentId, 'registrations'],
      });
    },
  });
};
