import { useQuery } from '@tanstack/react-query';

import { getBackendVersion } from '@/api/services/version.service';

export const useBackendVersion = () =>
  useQuery({
    queryKey: ['version'],
    queryFn: ({ signal }) => getBackendVersion(signal),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
