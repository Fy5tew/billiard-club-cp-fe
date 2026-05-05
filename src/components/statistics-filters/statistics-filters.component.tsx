import { Button, DatePicker, Select, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import type { CSSProperties, FC } from 'react';

import { StatisticsPeriod } from '@/pages/statistics/statistics.types';

import styles from './statistics-filters.styles.module.scss';
import type { StatisticsFiltersProps } from './statistics-filters.types';

const periodOptions = [
  {
    title: 'calendar',
    options: [
      { label: 'Сегодня', value: StatisticsPeriod.Today },
      { label: 'Текущая неделя', value: StatisticsPeriod.CurrentWeek },
      { label: 'Текущий месяц', value: StatisticsPeriod.CurrentMonth },
      { label: 'Текущий год', value: StatisticsPeriod.CurrentYear },
    ],
  },
  {
    title: 'rolling',
    options: [
      { label: '7 дней', value: StatisticsPeriod.Last7Days },
      { label: '30 дней', value: StatisticsPeriod.Last30Days },
      { label: '90 дней', value: StatisticsPeriod.Last90Days },
      { label: '6 месяцев', value: StatisticsPeriod.Last6Months },
      { label: '12 месяцев', value: StatisticsPeriod.Last12Months },
    ],
  },
];

const { RangePicker } = DatePicker;

const getPresetGridStyle = (count: number): CSSProperties => ({
  gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`,
});

export const StatisticsFilters: FC<StatisticsFiltersProps> = ({
  filters,
  tables,
  onPeriodChange,
  onDateRangeChange,
  onTableChange,
}) => {
  const handleDateRangeChange = (
    value: null | [Dayjs | null, Dayjs | null],
  ) => {
    if (value?.[0] && value[1]) {
      onDateRangeChange([value[0], value[1]]);
    }
  };

  return (
    <section className={styles.panel}>
      <div className={styles.periodField}>
        <Typography.Text className={styles.label}>Период</Typography.Text>
        <div className={styles.presetGroups}>
          {periodOptions.map((group) => {
            const presetGridStyle = getPresetGridStyle(group.options.length);

            return (
              <div key={group.title} className={styles.presetGroup}>
                <div className={styles.presets} style={presetGridStyle}>
                  {group.options.map((option) => (
                    <Button
                      key={option.value}
                      className={styles.presetButton}
                      type={
                        filters.period === option.value ? 'primary' : 'default'
                      }
                      onClick={() => onPeriodChange(option.value)}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>
            Диапазон дат
          </Typography.Text>
          <RangePicker
            className={styles.range}
            value={filters.dateRange}
            onChange={handleDateRangeChange}
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Стол</Typography.Text>
          <Select
            className={styles.control}
            allowClear
            showSearch
            placeholder="Все столы"
            value={filters.tableId}
            optionFilterProp="label"
            options={tables.map((table) => ({
              label: table.title,
              value: table.id,
            }))}
            onChange={onTableChange}
          />
        </label>
      </div>
    </section>
  );
};
