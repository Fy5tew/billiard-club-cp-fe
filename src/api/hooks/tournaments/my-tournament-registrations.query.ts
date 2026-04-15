import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import { selectAccessToken, useAuthStore } from '@/store/auth';

export const useMyTournamentRegistrations = (enabled = true) => {
  const accessToken = useAuthStore(selectAccessToken);
  const { tournamentsService } = useApi();

  return useQuery({
    queryKey: ['tournaments', 'my-registrations'],
    queryFn: async ({ signal }) => {
      return await tournamentsService.getMyRegistrations({
        abortSignal: signal,
      });
    },
    enabled: enabled && !!accessToken,
  });
};
