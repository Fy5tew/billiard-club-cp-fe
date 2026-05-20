import { Checkbox, DatePicker, InputNumber, Select, Typography } from 'antd';
import type { FC } from 'react';

import type { SimplifiedBilliardTableResponseBody } from '@/api/types/billiard-tables.types';
import type { SimplifiedUserResponseBody } from '@/api/types/users.types';
import styles from '@/components/list-filters/list-filters.styles.module.scss';

import type { BookingsFiltersState } from './bookings.types';

const { RangePicker } = DatePicker;

type BookingsFiltersProps = {
  filters: BookingsFiltersState;
  tables: SimplifiedBilliardTableResponseBody[];
  users: SimplifiedUserResponseBody[];
  onBilliardTableChange: (value?: string) => void;
  onUserChange: (value?: string) => void;
  onBookingDateRangeChange: (
    value?: BookingsFiltersState['bookingDateRange'],
  ) => void;
  onCreatedDateRangeChange: (
    value?: BookingsFiltersState['createdDateRange'],
  ) => void;
  onIncludeOutdatedChange: (value: boolean) => void;
  onMinTotalCostChange: (value?: number) => void;
  onMaxTotalCostChange: (value?: number) => void;
};

export const BookingsFilters: FC<BookingsFiltersProps> = ({
  filters,
  tables,
  users,
  onBilliardTableChange,
  onUserChange,
  onBookingDateRangeChange,
  onCreatedDateRangeChange,
  onIncludeOutdatedChange,
  onMinTotalCostChange,
  onMaxTotalCostChange,
}) => {
  const tableOptions = tables.map((table) => ({
    label: table.title,
    value: table.id,
  }));
  const userOptions = users.map((user) => ({
    label: `${user.surname} ${user.name} (${user.email})`,
    value: user.id,
  }));

  return (
    <section className={styles.panel}>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Стол</Typography.Text>
          <Select
            allowClear
            showSearch
            className={styles.control}
            placeholder="Все столы"
            value={filters.billiardTableId}
            optionFilterProp="label"
            options={tableOptions}
            onChange={onBilliardTableChange}
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Клиент</Typography.Text>
          <Select
            allowClear
            showSearch
            className={styles.control}
            placeholder="Все клиенты"
            value={filters.userId}
            optionFilterProp="label"
            options={userOptions}
            onChange={onUserChange}
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>
            Дата бронирования
          </Typography.Text>
          <RangePicker
            className={styles.range}
            value={filters.bookingDateRange}
            onChange={(value) =>
              onBookingDateRangeChange(
                value?.[0] && value[1]
                  ? [value[0].startOf('day'), value[1].endOf('day')]
                  : undefined,
              )
            }
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>
            Дата создания
          </Typography.Text>
          <RangePicker
            className={styles.range}
            value={filters.createdDateRange}
            onChange={(value) =>
              onCreatedDateRangeChange(
                value?.[0] && value[1]
                  ? [value[0].startOf('day'), value[1].endOf('day')]
                  : undefined,
              )
            }
          />
        </label>
      </div>
      <div className={styles.field}>
        <Typography.Text className={styles.label}>Сумма</Typography.Text>
        <div className={styles.numberRow}>
          <InputNumber
            min={0}
            max={filters.maxTotalCost}
            className={styles.control}
            placeholder="От"
            value={filters.minTotalCost}
            onChange={(value) =>
              onMinTotalCostChange(
                typeof value === 'number' ? value : undefined,
              )
            }
          />
          <InputNumber
            min={filters.minTotalCost ?? 0}
            className={styles.control}
            placeholder="До"
            value={filters.maxTotalCost}
            onChange={(value) =>
              onMaxTotalCostChange(
                typeof value === 'number' ? value : undefined,
              )
            }
          />
        </div>
      </div>
      <label className={styles.field}>
        <Checkbox
          checked={filters.includeOutdated}
          onChange={(event) => onIncludeOutdatedChange(event.target.checked)}
        >
          Показывать просроченные
        </Checkbox>
      </label>
    </section>
  );
};
