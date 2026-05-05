import type { SimplifiedBilliardTableResponseBody } from '@/api/types/billiard-tables.types';
import type {
  StatisticsFiltersState,
  StatisticsPeriod,
} from '@/pages/statistics/statistics.types';

export type StatisticsFiltersProps = {
  filters: StatisticsFiltersState;
  tables: SimplifiedBilliardTableResponseBody[];
  onPeriodChange: (period: StatisticsPeriod) => void;
  onDateRangeChange: (dateRange: StatisticsFiltersState['dateRange']) => void;
  onTableChange: (tableId?: string) => void;
};
