import { Input, InputNumber, Select, Typography } from 'antd';
import type { FC } from 'react';

import { BilliardTableType } from '@/api/types/billiard-tables.types';
import styles from '@/components/list-filters/list-filters.styles.module.scss';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';

import type { BilliardTablesFiltersState } from './billiard-tables.types';

type BilliardTablesFiltersProps = {
  filters: BilliardTablesFiltersState;
  onSearchChange: (value?: string) => void;
  onTypeChange: (value?: string) => void;
  onMinHourlyPriceChange: (value?: number) => void;
  onMaxHourlyPriceChange: (value?: number) => void;
};

export const BilliardTablesFilters: FC<BilliardTablesFiltersProps> = ({
  filters,
  onSearchChange,
  onTypeChange,
  onMinHourlyPriceChange,
  onMaxHourlyPriceChange,
}) => {
  const tableTypeOptions = Object.values(BilliardTableType).map((value) => ({
    label: billiardTableTypeToText(value),
    value,
  }));

  return (
    <section className={styles.panel}>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Название</Typography.Text>
          <Input
            allowClear
            className={styles.control}
            placeholder="Поиск по названию стола"
            value={filters.search}
            onChange={(event) =>
              onSearchChange(event.target.value || undefined)
            }
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Тип</Typography.Text>
          <Select
            allowClear
            className={styles.control}
            placeholder="Все типы"
            value={filters.type}
            options={tableTypeOptions}
            onChange={onTypeChange}
          />
        </label>
      </div>
      <div className={styles.field}>
        <Typography.Text className={styles.label}>Цена за час</Typography.Text>
        <div className={styles.numberRow}>
          <InputNumber
            min={0}
            max={filters.maxHourlyPrice}
            className={styles.control}
            placeholder="От"
            value={filters.minHourlyPrice}
            onChange={(value) =>
              onMinHourlyPriceChange(
                typeof value === 'number' ? value : undefined,
              )
            }
          />
          <InputNumber
            min={filters.minHourlyPrice ?? 0}
            className={styles.control}
            placeholder="До"
            value={filters.maxHourlyPrice}
            onChange={(value) =>
              onMaxHourlyPriceChange(
                typeof value === 'number' ? value : undefined,
              )
            }
          />
        </div>
      </div>
    </section>
  );
};
