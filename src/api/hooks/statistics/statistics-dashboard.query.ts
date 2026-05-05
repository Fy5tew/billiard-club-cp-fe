import { useQuery } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type { StatisticsQueryParams } from '@/api/types/statistics.types';

export const useStatisticsDashboard = (params: StatisticsQueryParams) => {
  const { statisticsService } = useApi();

  return useQuery({
    queryKey: ['statistics', 'dashboard', params],
    queryFn: async ({ signal }) => {
      return await statisticsService.getDashboard(params, {
        abortSignal: signal,
      });
    },
  });
};
