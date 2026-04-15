import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import type { TournamentId } from '@/api/types/tournaments.types';
import { GuestRole, UserRole } from '@/api/types/users.types';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useTournamentById = (id: TournamentId) => {
  const accessToken = useAuthStore(selectAccessToken);
  const { data: currentUser, isPending: isCurrentUserPending } =
    useCurrentUser();
  const { tournamentsService } = useApi();
  const currentUserRole = currentUser?.role ?? GuestRole;
  const shouldUsePrivateRead = currentUserRole >= UserRole.Manager;
  const isRoleResolved = !accessToken || !isCurrentUserPending;

  return useQuery({
    queryKey: [
      'tournaments',
      shouldUsePrivateRead ? 'private-details' : 'public-details',
      id,
    ],
    queryFn: async ({ signal }) => {
      const requestOptions = { abortSignal: signal };

      return shouldUsePrivateRead
        ? await tournamentsService.getById(id, requestOptions)
        : await tournamentsService.getPublicById(id, requestOptions);
    },
    enabled: Boolean(id) && isRoleResolved,
  });
};
