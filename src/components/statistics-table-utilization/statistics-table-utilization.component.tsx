import { Empty, Progress, Table, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { FC } from 'react';
import { Link } from 'react-router';

import type { StatisticsTableUtilizationResponseBody } from '@/api/types/statistics.types';
import { AppRoute } from '@/constants/app-route.constants';
import { formatStatisticsMoney } from '@/utils/format-statistics-money.util';

import styles from './statistics-table-utilization.styles.module.scss';

type StatisticsTableUtilizationProps = {
  tables: StatisticsTableUtilizationResponseBody[];
};

const columns: ColumnsType<StatisticsTableUtilizationResponseBody> = [
  {
    title: 'Стол',
    dataIndex: 'tableName',
    key: 'tableName',
    sorter: (left, right) => left.tableName.localeCompare(right.tableName),
    render: (_, table) => (
      <Link
        className={styles.tableLink}
        to={AppRoute.BILLIARD_TABLE.replace(':id', table.tableId)}
      >
        {table.tableName}
      </Link>
    ),
  },
  {
    title: 'Брони',
    dataIndex: 'bookingsCount',
    key: 'bookingsCount',
    width: 110,
    sorter: (left, right) => left.bookingsCount - right.bookingsCount,
  },
  {
    title: 'Оплачено',
    dataIndex: 'paidBookingsCount',
    key: 'paidBookingsCount',
    width: 110,
    sorter: (left, right) => left.paidBookingsCount - right.paidBookingsCount,
  },
  {
    title: 'Выручка',
    dataIndex: 'revenue',
    key: 'revenue',
    width: 140,
    sorter: (left, right) => left.revenue - right.revenue,
    render: (value: number) => formatStatisticsMoney(value),
  },
  {
    title: 'Загрузка',
    dataIndex: 'totalUsageDuration',
    key: 'totalUsageDuration',
    width: 130,
    sorter: (left, right) => left.totalUsageDuration - right.totalUsageDuration,
    render: (value: number) => `${value.toFixed(2)} ч`,
  },
  {
    title: 'Утилизация',
    dataIndex: 'utilizationPercent',
    key: 'utilizationPercent',
    width: 190,
    sorter: (left, right) => left.utilizationPercent - right.utilizationPercent,
    render: (value: number) => (
      <Progress percent={Math.min(100, value)} size="small" />
    ),
  },
];

export const StatisticsTableUtilization: FC<
  StatisticsTableUtilizationProps
> = ({ tables }) => {
  const maxRevenue = Math.max(...tables.map((table) => table.revenue), 0);

  return (
    <section className={styles.card}>
      <Typography.Title level={4}>Загрузка столов</Typography.Title>
      {tables.length ? (
        <>
          <div className={styles.profitability}>
            {tables.map((table) => (
              <div key={table.tableId} className={styles.profitabilityRow}>
                <Link
                  className={styles.tableLink}
                  to={AppRoute.BILLIARD_TABLE.replace(':id', table.tableId)}
                >
                  {table.tableName}
                </Link>
                <div className={styles.track}>
                  <div
                    className={styles.bar}
                    style={{
                      width: `${maxRevenue ? (table.revenue / maxRevenue) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className={styles.revenue}>
                  {formatStatisticsMoney(table.revenue)}
                </span>
              </div>
            ))}
          </div>
          <Table
            rowKey="tableId"
            columns={columns}
            dataSource={tables}
            pagination={false}
            scroll={{ x: 760 }}
          />
        </>
      ) : (
        <div className={styles.emptyState}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="Нет данных"
          />
        </div>
      )}
    </section>
  );
};
