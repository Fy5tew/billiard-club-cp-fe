import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { TournamentId } from '@/api/types/tournaments.types';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useTournamentRegistrations = (
  tournamentId: TournamentId,
  enabled = true,
) => {
  const accessToken = useAuthStore(selectAccessToken);
  const { tournamentsService } = useApi();

  return useQuery({
    queryKey: ['tournaments', tournamentId, 'registrations'],
    queryFn: async ({ signal }) => {
      return await tournamentsService.getRegistrations(tournamentId, {
        abortSignal: signal,
      });
    },
    enabled: enabled && !!accessToken,
  });
};
