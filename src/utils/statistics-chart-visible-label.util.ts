import { StatisticsChartGroup } from '@/api/types/statistics.types';

export const shouldShowStatisticsChartLabel = (
  index: number,
  total: number,
  groupBy: StatisticsChartGroup,
): boolean => {
  if (total <= 12) {
    return true;
  }

  if (index === 0 || index === total - 1) {
    return true;
  }

  const step = groupBy === StatisticsChartGroup.Day ? 5 : 2;

  return index % step === 0;
};
