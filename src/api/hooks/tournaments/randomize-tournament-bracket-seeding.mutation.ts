import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { TournamentId } from '@/api/types/tournaments.types';

import { invalidateTournamentQueries } from './invalidate-tournament-queries.util';

export const useRandomizeTournamentBracketSeeding = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async (tournamentId: TournamentId) => {
      return await tournamentsService.randomizeBracketSeeding(tournamentId);
    },
    onSuccess: async (_, tournamentId) => {
      await invalidateTournamentQueries(queryClient, tournamentId);
    },
  });
};
