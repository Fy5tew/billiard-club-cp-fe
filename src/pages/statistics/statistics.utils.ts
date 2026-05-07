import dayjs, { type Dayjs } from 'dayjs';

import type { StatisticsQueryParams } from '@/api/types/statistics.types';

import {
  StatisticsPeriod,
  type StatisticsFiltersState,
} from './statistics.types';

const FILTER_DATE_FORMAT = 'YYYY-MM-DD';

const MONTHS = [
  'январь',
  'февраль',
  'март',
  'апрель',
  'май',
  'июнь',
  'июль',
  'август',
  'сентябрь',
  'октябрь',
  'ноябрь',
  'декабрь',
];

const getCurrentWeekRange = (date: Dayjs): [Dayjs, Dayjs] => {
  const daysFromMonday = (date.day() + 6) % 7;
  const weekStart = date.subtract(daysFromMonday, 'day').startOf('day');

  return [weekStart, weekStart.add(6, 'day').endOf('day')];
};

export const getPeriodRange = (period: StatisticsPeriod): [Dayjs, Dayjs] => {
  const now = dayjs();

  switch (period) {
    case StatisticsPeriod.Today:
      return [now.startOf('day'), now.endOf('day')];
    case StatisticsPeriod.CurrentWeek:
      return getCurrentWeekRange(now);
    case StatisticsPeriod.CurrentMonth:
      return [now.startOf('month'), now.endOf('month')];
    case StatisticsPeriod.CurrentYear:
      return [now.startOf('year'), now.endOf('year')];
    case StatisticsPeriod.Last7Days:
      return [now.subtract(6, 'day').startOf('day'), now.endOf('day')];
    case StatisticsPeriod.Last30Days:
      return [now.subtract(29, 'day').startOf('day'), now.endOf('day')];
    case StatisticsPeriod.Last90Days:
      return [now.subtract(89, 'day').startOf('day'), now.endOf('day')];
    case StatisticsPeriod.Last6Months:
      return [now.subtract(5, 'month').startOf('month'), now.endOf('day')];
    case StatisticsPeriod.Last12Months:
      return [now.subtract(11, 'month').startOf('month'), now.endOf('day')];
    case StatisticsPeriod.Custom:
      return [now.subtract(29, 'day').startOf('day'), now.endOf('day')];
  }
};

export const getDefaultStatisticsFilters = (): StatisticsFiltersState => ({
  period: StatisticsPeriod.Last30Days,
  dateRange: getPeriodRange(StatisticsPeriod.Last30Days),
});

const isStatisticsPeriod = (
  value: string | null,
): value is StatisticsPeriod => {
  return Object.values(StatisticsPeriod).includes(value as StatisticsPeriod);
};

const isPresetStatisticsPeriod = (period: StatisticsPeriod): boolean => {
  return period !== StatisticsPeriod.Custom;
};

const getDateFromSearchParam = (value: string | null): Dayjs | null => {
  if (!value) {
    return null;
  }

  const date = dayjs(value);

  return date.isValid() ? date : null;
};

export const getStatisticsFiltersFromSearchParams = (
  searchParams: URLSearchParams,
): StatisticsFiltersState => {
  const defaultFilters = getDefaultStatisticsFilters();
  const periodParam = searchParams.get('period');
  const dateFrom = getDateFromSearchParam(searchParams.get('dateFrom'));
  const dateTo = getDateFromSearchParam(searchParams.get('dateTo'));

  if (
    isStatisticsPeriod(periodParam) &&
    isPresetStatisticsPeriod(periodParam)
  ) {
    return {
      period: periodParam,
      dateRange: getPeriodRange(periodParam),
      tableId: searchParams.get('tableId') ?? undefined,
    };
  }

  if (dateFrom && dateTo) {
    return {
      period: StatisticsPeriod.Custom,
      dateRange: [dateFrom.startOf('day'), dateTo.endOf('day')],
      tableId: searchParams.get('tableId') ?? undefined,
    };
  }

  return {
    ...defaultFilters,
    tableId: searchParams.get('tableId') ?? undefined,
  };
};

export const mapFiltersToSearchParams = ({
  period,
  dateRange,
  tableId,
}: StatisticsFiltersState): URLSearchParams => {
  const searchParams = new URLSearchParams();

  if (isPresetStatisticsPeriod(period)) {
    searchParams.set('period', period);
  } else {
    searchParams.set('dateFrom', dateRange[0].format(FILTER_DATE_FORMAT));
    searchParams.set('dateTo', dateRange[1].format(FILTER_DATE_FORMAT));
  }

  if (tableId) {
    searchParams.set('tableId', tableId);
  }

  return searchParams;
};

export const resolveStatisticsDateRange = ({
  period,
  dateRange,
}: StatisticsFiltersState): StatisticsFiltersState['dateRange'] => {
  return isPresetStatisticsPeriod(period) ? getPeriodRange(period) : dateRange;
};

export const mapFiltersToQueryParams = (
  filters: StatisticsFiltersState,
): StatisticsQueryParams => {
  const dateRange = resolveStatisticsDateRange(filters);

  return {
    dateFrom: dateRange[0].startOf('day').format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
    dateTo: dateRange[1].endOf('day').format('YYYY-MM-DDTHH:mm:ss.SSS[Z]'),
    tableId: filters.tableId,
  };
};

export const hasStatisticsFilters = (
  filters: StatisticsFiltersState,
): boolean => {
  const defaultFilters = getDefaultStatisticsFilters();
  const resolvedDateRange = resolveStatisticsDateRange(filters);
  const defaultDateRange = resolveStatisticsDateRange(defaultFilters);

  return Boolean(
    filters.tableId ||
      !resolvedDateRange[0].isSame(defaultDateRange[0], 'day') ||
      !resolvedDateRange[1].isSame(defaultDateRange[1], 'day'),
  );
};

export const formatStatisticsDateRange = (
  dateRange: StatisticsFiltersState['dateRange'],
): string => {
  const [dateFrom, dateTo] = dateRange;

  if (dateFrom.isSame(dateTo, 'day')) {
    return dateFrom.format('DD.MM.YYYY');
  }

  return `${dateFrom.format('DD.MM.YYYY')} - ${dateTo.format('DD.MM.YYYY')}`;
};

const isFullMonthRange = (
  dateRange: StatisticsFiltersState['dateRange'],
): boolean => {
  const [dateFrom, dateTo] = dateRange;

  return (
    dateFrom.isSame(dateFrom.startOf('month'), 'day') &&
    dateTo.isSame(dateFrom.endOf('month'), 'day')
  );
};

const isFullYearRange = (
  dateRange: StatisticsFiltersState['dateRange'],
): boolean => {
  const [dateFrom, dateTo] = dateRange;

  return (
    dateFrom.isSame(dateFrom.startOf('year'), 'day') &&
    dateTo.isSame(dateFrom.endOf('year'), 'day')
  );
};

const formatStatisticsMonthTitle = (date: Dayjs): string => {
  return `Статистика за ${MONTHS[date.month()]} ${date.year()} года`;
};

const formatStatisticsYearTitle = (year: number): string => {
  return `Статистика за ${year} год`;
};

const formatStatisticsDateTitle = (date: string): string => {
  return `Статистика за ${date}`;
};

const getStatisticsRangeTitle = (
  dateRange: StatisticsFiltersState['dateRange'],
): string | null => {
  const [dateFrom, dateTo] = dateRange;
  const now = dayjs();
  const currentWeekRange = getCurrentWeekRange(now);
  const rollingPeriods: Array<{
    dateFrom: Dayjs;
    title: string;
  }> = [
    {
      dateFrom: now.subtract(6, 'day').startOf('day'),
      title: 'Статистика за последние 7 дней',
    },
    {
      dateFrom: now.subtract(29, 'day').startOf('day'),
      title: 'Статистика за последние 30 дней',
    },
    {
      dateFrom: now.subtract(89, 'day').startOf('day'),
      title: 'Статистика за последние 90 дней',
    },
    {
      dateFrom: now.subtract(5, 'month').startOf('month'),
      title: 'Статистика за последние 6 месяцев',
    },
    {
      dateFrom: now.subtract(11, 'month').startOf('month'),
      title: 'Статистика за последние 12 месяцев',
    },
  ];

  if (dateFrom.isSame(now, 'day') && dateTo.isSame(now, 'day')) {
    return 'Статистика за сегодня';
  }

  if (
    dateFrom.isSame(currentWeekRange[0], 'day') &&
    dateTo.isSame(currentWeekRange[1], 'day')
  ) {
    return 'Статистика за текущую неделю';
  }

  if (
    dateFrom.isSame(now.startOf('month'), 'day') &&
    dateTo.isSame(now.endOf('month'), 'day')
  ) {
    return formatStatisticsMonthTitle(now);
  }

  if (
    dateFrom.isSame(now.startOf('year'), 'day') &&
    dateTo.isSame(now.endOf('year'), 'day')
  ) {
    return formatStatisticsYearTitle(now.year());
  }

  const rollingPeriod = rollingPeriods.find((period) => {
    return dateFrom.isSame(period.dateFrom, 'day') && dateTo.isSame(now, 'day');
  });

  if (rollingPeriod) {
    return rollingPeriod.title;
  }

  if (dateFrom.isSame(dateTo, 'day')) {
    return formatStatisticsDateTitle(dateFrom.format('DD.MM.YYYY'));
  }

  if (isFullMonthRange(dateRange)) {
    return formatStatisticsMonthTitle(dateFrom);
  }

  if (isFullYearRange(dateRange)) {
    return formatStatisticsYearTitle(dateFrom.year());
  }

  return null;
};

export const getStatisticsPeriodTitle = ({
  period,
  dateRange,
}: StatisticsFiltersState): string => {
  const [dateFrom] = dateRange;

  switch (period) {
    case StatisticsPeriod.Today:
      return 'Статистика за сегодня';
    case StatisticsPeriod.CurrentWeek:
      return 'Статистика за текущую неделю';
    case StatisticsPeriod.CurrentMonth:
      return formatStatisticsMonthTitle(dateFrom);
    case StatisticsPeriod.CurrentYear:
      return formatStatisticsYearTitle(dateFrom.year());
    case StatisticsPeriod.Last7Days:
      return 'Статистика за последние 7 дней';
    case StatisticsPeriod.Last30Days:
      return 'Статистика за последние 30 дней';
    case StatisticsPeriod.Last90Days:
      return 'Статистика за последние 90 дней';
    case StatisticsPeriod.Last6Months:
      return 'Статистика за последние 6 месяцев';
    case StatisticsPeriod.Last12Months:
      return 'Статистика за последние 12 месяцев';
    case StatisticsPeriod.Custom:
      return (
        getStatisticsRangeTitle(dateRange) ?? 'Статистика за выбранный период'
      );
  }
};
