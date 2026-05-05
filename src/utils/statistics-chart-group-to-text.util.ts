import { StatisticsChartGroup } from '@/api/types/statistics.types';

export const statisticsChartGroupToText = (
  group: StatisticsChartGroup,
): string => {
  return {
    [StatisticsChartGroup.Day]: 'дням',
    [StatisticsChartGroup.Week]: 'неделям',
    [StatisticsChartGroup.Month]: 'месяцам',
  }[group];
};
