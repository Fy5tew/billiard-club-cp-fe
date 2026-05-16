import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import type { TournamentId } from '@/api/types/tournaments.types';
import { GuestRole } from '@/api/types/users.types';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useTournamentParticipants = (
  tournamentId: TournamentId,
  enabled = true,
) => {
  const accessToken = useAuthStore(selectAccessToken);
  const { data: currentUser, isPending: isCurrentUserPending } =
    useCurrentUser();
  const { tournamentsService } = useApi();
  const isRoleResolved = !accessToken || !isCurrentUserPending;

  return useQuery({
    queryKey: [
      'tournaments',
      tournamentId,
      'participants',
      currentUser?.role ?? GuestRole,
      currentUser?.id ?? 'guest',
    ],
    queryFn: async ({ signal }) => {
      return await tournamentsService.getParticipants(tournamentId, {
        abortSignal: signal,
      });
    },
    enabled: enabled && Boolean(tournamentId) && isRoleResolved,
  });
};
