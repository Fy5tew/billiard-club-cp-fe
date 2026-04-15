import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  CreateTournamentRegistrationDto,
  TournamentId,
} from '@/api/types/tournaments.types';

type RegisterUserForTournamentPayload = CreateTournamentRegistrationDto & {
  tournamentId: TournamentId;
};

export const useRegisterUserForTournamentById = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({
      tournamentId,
      userId,
    }: RegisterUserForTournamentPayload) => {
      return await tournamentsService.registerUser(tournamentId, { userId });
    },
    onSuccess: async (_, payload) => {
      await queryClient.refetchQueries({ queryKey: ['tournaments'] });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', payload.tournamentId],
      });
      await queryClient.refetchQueries({
        queryKey: ['tournaments', payload.tournamentId, 'registrations'],
      });
    },
  });
};
