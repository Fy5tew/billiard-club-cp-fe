import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  SetTournamentMatchResultRequestBody,
  TournamentId,
} from '@/api/types/tournaments.types';

import { invalidateTournamentQueries } from './invalidate-tournament-queries.util';

type SetTournamentMatchResultPayload = SetTournamentMatchResultRequestBody & {
  tournamentId: TournamentId;
  matchId: string;
};

export const useSetTournamentMatchResult = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({
      tournamentId,
      matchId,
      winnerUserId,
      scoreA,
      scoreB,
      winReason,
    }: SetTournamentMatchResultPayload) => {
      return await tournamentsService.setMatchResult(tournamentId, matchId, {
        winnerUserId,
        scoreA,
        scoreB,
        winReason,
      });
    },
    onSuccess: async (_, payload) => {
      await invalidateTournamentQueries(queryClient, payload.tournamentId);
    },
  });
};
