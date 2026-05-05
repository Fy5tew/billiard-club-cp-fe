import type { Dayjs } from 'dayjs';

export const StatisticsPeriod = {
  Today: 'today',
  CurrentWeek: 'current-week',
  CurrentMonth: 'current-month',
  CurrentYear: 'current-year',
  Last7Days: 'last-7-days',
  Last30Days: 'last-30-days',
  Last90Days: 'last-90-days',
  Last6Months: 'last-6-months',
  Last12Months: 'last-12-months',
  Custom: 'custom',
} as const;

export type StatisticsPeriod =
  (typeof StatisticsPeriod)[keyof typeof StatisticsPeriod];

export type StatisticsFiltersState = {
  period: StatisticsPeriod;
  dateRange: [Dayjs, Dayjs];
  tableId?: string;
};
