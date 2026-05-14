import { DatePicker, Input, InputNumber, Typography } from 'antd';
import type { FC } from 'react';

import styles from '@/components/list-filters/list-filters.styles.module.scss';

import type { TournamentsFiltersState } from './tournaments.types';

const { RangePicker } = DatePicker;

type TournamentsFiltersProps = {
  filters: TournamentsFiltersState;
  showRegistrationDeadlineRange: boolean;
  onSearchChange: (value?: string) => void;
  onStartDateRangeChange: (
    value?: TournamentsFiltersState['startDateRange'],
  ) => void;
  onRegistrationDeadlineRangeChange: (
    value?: TournamentsFiltersState['registrationDeadlineRange'],
  ) => void;
  onMinEntryFeeChange: (value?: number) => void;
  onMaxEntryFeeChange: (value?: number) => void;
};

const TournamentsFilters: FC<TournamentsFiltersProps> = ({
  filters,
  showRegistrationDeadlineRange,
  onSearchChange,
  onStartDateRangeChange,
  onRegistrationDeadlineRangeChange,
  onMinEntryFeeChange,
  onMaxEntryFeeChange,
}) => {
  return (
    <section className={styles.panel}>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Название</Typography.Text>
          <Input
            allowClear
            className={styles.control}
            placeholder="Поиск по названию турнира"
            value={filters.search}
            onChange={(event) =>
              onSearchChange(event.target.value || undefined)
            }
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>
            Дата турнира
          </Typography.Text>
          <RangePicker
            className={styles.range}
            value={filters.startDateRange}
            onChange={(value) =>
              onStartDateRangeChange(
                value?.[0] && value[1]
                  ? [value[0].startOf('day'), value[1].endOf('day')]
                  : undefined,
              )
            }
          />
        </label>
        {showRegistrationDeadlineRange && (
          <label className={styles.field}>
            <Typography.Text className={styles.label}>
              Дедлайн регистрации
            </Typography.Text>
            <RangePicker
              className={styles.range}
              value={filters.registrationDeadlineRange}
              onChange={(value) =>
                onRegistrationDeadlineRangeChange(
                  value?.[0] && value[1]
                    ? [value[0].startOf('day'), value[1].endOf('day')]
                    : undefined,
                )
              }
            />
          </label>
        )}
      </div>
      <div className={styles.field}>
        <Typography.Text className={styles.label}>Взнос</Typography.Text>
        <div className={styles.numberRow}>
          <InputNumber
            min={0}
            max={filters.maxEntryFee}
            className={styles.control}
            placeholder="От"
            value={filters.minEntryFee}
            onChange={(value) =>
              onMinEntryFeeChange(typeof value === 'number' ? value : undefined)
            }
          />
          <InputNumber
            min={filters.minEntryFee ?? 0}
            className={styles.control}
            placeholder="До"
            value={filters.maxEntryFee}
            onChange={(value) =>
              onMaxEntryFeeChange(typeof value === 'number' ? value : undefined)
            }
          />
        </div>
      </div>
    </section>
  );
};

export { TournamentsFilters };
export default TournamentsFilters;
