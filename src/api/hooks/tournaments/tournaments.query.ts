import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useTournaments = () => {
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
      shouldUsePrivateRead ? 'private-list' : 'public-list',
    ],
    queryFn: async ({ signal }) => {
      const requestOptions = { abortSignal: signal };

      return shouldUsePrivateRead
        ? await tournamentsService.getList(requestOptions)
        : await tournamentsService.getPublicList(requestOptions);
    },
    enabled: isRoleResolved,
  });
};
