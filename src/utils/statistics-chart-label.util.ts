import dayjs from 'dayjs';

import { StatisticsChartGroup } from '@/api/types/statistics.types';

const MONTH_LABELS = [
  'янв',
  'фев',
  'мар',
  'апр',
  'май',
  'июн',
  'июл',
  'авг',
  'сен',
  'окт',
  'ноя',
  'дек',
];

const MONTH_TOOLTIP_LABELS = [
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

export const formatStatisticsChartAxisLabel = (
  label: string,
  groupBy: StatisticsChartGroup,
): string => {
  const date = dayjs(label);

  if (!date.isValid()) {
    return label;
  }

  switch (groupBy) {
    case StatisticsChartGroup.Day:
      return date.format('DD.MM');
    case StatisticsChartGroup.Week:
      return date.format('DD.MM');
    case StatisticsChartGroup.Month:
      return MONTH_LABELS[date.month()] ?? label;
  }
};

export const formatStatisticsChartTooltipLabel = (
  label: string,
  groupBy: StatisticsChartGroup,
): string => {
  const date = dayjs(label);

  if (!date.isValid()) {
    return label;
  }

  switch (groupBy) {
    case StatisticsChartGroup.Day:
      return date.format('DD.MM.YYYY');
    case StatisticsChartGroup.Week: {
      const weekEnd = date.add(6, 'day');
      return `${date.format('DD.MM.YYYY')} - ${weekEnd.format('DD.MM.YYYY')}`;
    }
    case StatisticsChartGroup.Month:
      return `${MONTH_TOOLTIP_LABELS[date.month()]} ${date.year()}`;
  }
};
