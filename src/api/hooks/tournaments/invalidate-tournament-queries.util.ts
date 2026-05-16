import type { QueryClient } from '@tanstack/react-query';

import type { TournamentId } from '@/api/types/tournaments.types';

export const invalidateTournamentQueries = async (
  queryClient: QueryClient,
  tournamentId: TournamentId,
) => {
  await queryClient.refetchQueries({ queryKey: ['tournaments'] });
  await queryClient.refetchQueries({ queryKey: ['tournaments', tournamentId] });
  await queryClient.refetchQueries({
    queryKey: ['tournaments', tournamentId, 'registrations'],
  });
  await queryClient.refetchQueries({
    queryKey: ['tournaments', tournamentId, 'participants'],
  });
  await queryClient.refetchQueries({
    queryKey: ['tournaments', tournamentId, 'bracket'],
  });
  await queryClient.refetchQueries({
    queryKey: ['tournaments', tournamentId, 'leaderboard'],
  });
  await queryClient.refetchQueries({
    queryKey: ['tournaments', 'my-registrations'],
  });
};
