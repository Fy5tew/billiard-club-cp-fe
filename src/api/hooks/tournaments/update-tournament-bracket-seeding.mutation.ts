import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  TournamentId,
  UpdateTournamentBracketSeedingRequestBody,
} from '@/api/types/tournaments.types';

import { invalidateTournamentQueries } from './invalidate-tournament-queries.util';

type UpdateTournamentBracketSeedingPayload =
  UpdateTournamentBracketSeedingRequestBody & {
    tournamentId: TournamentId;
  };

export const useUpdateTournamentBracketSeeding = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({
      tournamentId,
      slots,
    }: UpdateTournamentBracketSeedingPayload) => {
      return await tournamentsService.updateBracketSeeding(tournamentId, {
        slots,
      });
    },
    onSuccess: async (_, payload) => {
      await invalidateTournamentQueries(queryClient, payload.tournamentId);
    },
  });
};
