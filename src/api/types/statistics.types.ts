import type { BilliardTableId } from './billiard-tables.types';

export const StatisticsChartGroup = {
  Day: 'day',
  Week: 'week',
  Month: 'month',
} as const;

export type StatisticsChartGroup =
  (typeof StatisticsChartGroup)[keyof typeof StatisticsChartGroup];

export type StatisticsQueryParams = {
  dateFrom?: string;
  dateTo?: string;
  tableId?: BilliardTableId;
};

export type StatisticsKpiResponseBody = {
  totalRevenue: number;
  bookingsCount: number;
  cancelledBookingsCount: number;
  averageBookingValue: number;
  averagePlayDuration: number;
  potentialRevenue: number;
};

export type StatisticsChartPoint = {
  label: string;
  value: number;
};

export type StatisticsChartResponseBody = {
  groupBy: StatisticsChartGroup;
  points: StatisticsChartPoint[];
};

export type StatisticsPeakHourResponseBody = {
  weekday: number;
  weekdayLabel: string;
  hour: number;
  bookingsCount: number;
  occupiedHours: number;
};

export type StatisticsTableUtilizationResponseBody = {
  tableId: BilliardTableId;
  tableName: string;
  bookingsCount: number;
  paidBookingsCount: number;
  revenue: number;
  totalUsageDuration: number;
  utilizationPercent: number;
};

export type StatisticsDashboardResponseBody = {
  kpi: StatisticsKpiResponseBody;
  revenueChart: StatisticsChartResponseBody;
  bookingsChart: StatisticsChartResponseBody;
  peakHours: StatisticsPeakHourResponseBody[];
  tableUtilization: StatisticsTableUtilizationResponseBody[];
};
