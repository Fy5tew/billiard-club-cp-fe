import { Alert, Button, Card, Col, Flex, Modal, Row, Typography } from 'antd';
import { useMemo, type FC } from 'react';
import { Link, useSearchParams } from 'react-router';

import { useBilliardTablesSimplified } from '@/api/hooks/billiard_tables/billiard-tables-simplified.query';
import { useStatisticsDashboard } from '@/api/hooks/statistics/statistics-dashboard.query';
import { StatisticsDashboardSkeleton } from '@/components/content-skeletons';
import { FilterButton } from '@/components/filter-button';
import { StatisticsBookingsChart } from '@/components/statistics-bookings-chart';
import { StatisticsFilters } from '@/components/statistics-filters';
import { StatisticsKpiCards } from '@/components/statistics-kpi-cards';
import { StatisticsPeakHours } from '@/components/statistics-peak-hours';
import { StatisticsRevenueChart } from '@/components/statistics-revenue-chart';
import { StatisticsTableUtilization } from '@/components/statistics-table-utilization';
import { AppRoute } from '@/constants/app-route.constants';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';

import styles from './statistics.styles.module.scss';
import {
  StatisticsPeriod,
  type StatisticsFiltersState,
} from './statistics.types';
import {
  formatStatisticsDateRange,
  getDefaultStatisticsFilters,
  getPeriodRange,
  getStatisticsFiltersFromSearchParams,
  getStatisticsPeriodTitle,
  hasStatisticsFilters,
  mapFiltersToQueryParams,
  mapFiltersToSearchParams,
  resolveStatisticsDateRange,
} from './statistics.utils';

export const StatisticsPage: FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const appliedFilters = useMemo(
    () =>
      getStatisticsFiltersFromSearchParams(
        new URLSearchParams(searchParamsString),
      ),
    [searchParamsString],
  );
  const {
    draftFilters,
    isFiltersModalOpen,
    setDraftFilters,
    handleFiltersApply,
    handleFiltersModalClose,
    handleFiltersModalOpen,
    handleFiltersReset,
  } = useListPageFilters({
    appliedFilters,
    getDefaultFilters: getDefaultStatisticsFilters,
    mapFiltersToSearchParams,
    setSearchParams,
  });

  const queryParams = useMemo(
    () => mapFiltersToQueryParams(appliedFilters),
    [appliedFilters],
  );
  const dashboardQuery = useStatisticsDashboard(queryParams);
  const tablesQuery = useBilliardTablesSimplified();
  const displayFilters = useMemo(
    () => ({
      ...appliedFilters,
      dateRange: resolveStatisticsDateRange(appliedFilters),
    }),
    [appliedFilters],
  );
  const selectedTable = tablesQuery.data?.find(
    (table) => table.id === appliedFilters.tableId,
  );
  const statisticsTitle = getStatisticsPeriodTitle(displayFilters);
  const statisticsDateRange = formatStatisticsDateRange(
    displayFilters.dateRange,
  );
  const shouldShowDateRangeInSubtitle =
    !statisticsTitle.includes(statisticsDateRange);
  const selectedTableRoute = selectedTable
    ? AppRoute.BILLIARD_TABLE.replace(':id', selectedTable.id)
    : null;

  const handlePeriodChange = (period: StatisticsPeriod) => {
    setDraftFilters((current) => ({
      ...current,
      period,
      dateRange:
        period === StatisticsPeriod.Custom
          ? current.dateRange
          : getPeriodRange(period),
    }));
  };

  const handleDateRangeChange = (
    dateRange: StatisticsFiltersState['dateRange'],
  ) => {
    setDraftFilters((current) => ({
      ...current,
      period: StatisticsPeriod.Custom,
      dateRange,
    }));
  };

  const handleTableChange = (tableId?: string) => {
    setDraftFilters((current) => ({ ...current, tableId }));
  };

  const isLoading = dashboardQuery.isFetching;
  const isError = dashboardQuery.isError && !dashboardQuery.data;

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <Flex className={styles.header} justify="space-between" gap="large">
        <div className={styles.heading}>
          <Typography.Title level={2} className={styles.title}>
            {statisticsTitle}
          </Typography.Title>
          <Typography.Text type="secondary" className={styles.subtitle}>
            {shouldShowDateRangeInSubtitle && <>{statisticsDateRange}</>}
            {shouldShowDateRangeInSubtitle && selectedTableRoute && (
              <span className={styles.subtitleSeparator}>·</span>
            )}
            {selectedTable && selectedTableRoute && (
              <Link className={styles.subtitleLink} to={selectedTableRoute}>
                стол "{selectedTable.title}"
              </Link>
            )}
          </Typography.Text>
        </div>
        <FilterButton
          hasActiveFilters={hasStatisticsFilters(appliedFilters)}
          onClick={handleFiltersModalOpen}
        />
      </Flex>
      <Modal
        open={isFiltersModalOpen}
        title="Фильтры"
        width={680}
        footer={
          <Flex justify="space-between" gap="small">
            <Button danger onClick={handleFiltersReset}>
              Сбросить
            </Button>
            <Flex gap="small">
              <Button onClick={handleFiltersModalClose}>Отмена</Button>
              <Button type="primary" onClick={handleFiltersApply}>
                Применить
              </Button>
            </Flex>
          </Flex>
        }
        onCancel={handleFiltersModalClose}
      >
        <StatisticsFilters
          filters={draftFilters}
          tables={tablesQuery.data ?? []}
          onPeriodChange={handlePeriodChange}
          onDateRangeChange={handleDateRangeChange}
          onTableChange={handleTableChange}
        />
      </Modal>
      <div className={styles.content}>
        {isError && (
          <Alert
            type="error"
            showIcon
            message="Не удалось загрузить статистику"
            description="Обновите страницу или измените выбранные фильтры."
          />
        )}
        {isLoading && (
          <div className={styles.skeleton}>
            <StatisticsDashboardSkeleton />
          </div>
        )}
        {!isLoading && !isError && dashboardQuery.data && (
          <>
            <StatisticsKpiCards kpi={dashboardQuery.data.kpi} />
            <Row gutter={[16, 16]}>
              <Col xs={24} xl={12}>
                <StatisticsRevenueChart
                  chart={dashboardQuery.data.revenueChart}
                />
              </Col>
              <Col xs={24} xl={12}>
                <StatisticsBookingsChart
                  chart={dashboardQuery.data.bookingsChart}
                />
              </Col>
            </Row>
            <StatisticsPeakHours peakHours={dashboardQuery.data.peakHours} />
            <StatisticsTableUtilization
              tables={dashboardQuery.data.tableUtilization}
            />
          </>
        )}
      </div>
    </Card>
  );
};
