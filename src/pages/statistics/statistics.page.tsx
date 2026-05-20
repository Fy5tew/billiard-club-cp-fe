import { Alert, Button, Card, Col, Flex, Modal, Row, Typography } from 'antd';
import { useMemo, type FC } from 'react';
import { Link, useSearchParams } from 'react-router';

import { useBilliardTablesSimplified } from '@/api/hooks/billiard_tables/billiard-tables-simplified.query';
import { useStatisticsDashboard } from '@/api/hooks/statistics/statistics-dashboard.query';
import { StatisticsDashboardSkeleton } from '@/components/content-skeletons';
import { FilterButton } from '@/components/filter-button';
import { PageHeader } from '@/components/page-header';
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
  const selectedTableRoute = selectedTable
    ? AppRoute.BILLIARD_TABLE.replace(':id', selectedTable.id)
    : null;
  const selectedTableText = selectedTable?.title ?? 'Все столы';
  const activePeriodText =
    displayFilters.period === StatisticsPeriod.Custom
      ? 'Произвольный период'
      : statisticsTitle;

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
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <div className={styles.content}>
        <PageHeader
          eyebrow="Статистика"
          title="Статистика клуба"
          subtitle="Выручка, загрузка и статистика по столам"
          actions={
            <FilterButton
              hasActiveFilters={hasStatisticsFilters(appliedFilters)}
              onClick={handleFiltersModalOpen}
            />
          }
        />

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

        <div className={styles.scrollArea}>
          <div className={styles.headerMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Период</span>
              <span className={styles.metaValue}>{activePeriodText}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Диапазон</span>
              <span className={styles.metaValue}>{statisticsDateRange}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Стол</span>
              {selectedTableRoute ? (
                <Link className={styles.metaLink} to={selectedTableRoute}>
                  {selectedTableText}
                </Link>
              ) : (
                <span className={styles.metaValue}>{selectedTableText}</span>
              )}
            </div>
          </div>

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
              <section className={styles.dashboardSection}>
                <div className={styles.sectionHeader}>
                  <Typography.Title level={4} className={styles.sectionTitle}>
                    Ключевые показатели
                  </Typography.Title>
                </div>
                <StatisticsKpiCards kpi={dashboardQuery.data.kpi} />
              </section>

              <section className={styles.dashboardSection}>
                <div className={styles.sectionHeader}>
                  <Typography.Title level={4} className={styles.sectionTitle}>
                    Динамика
                  </Typography.Title>
                </div>
                <Row gutter={[18, 18]}>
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
              </section>

              <section className={styles.dashboardSection}>
                <div className={styles.sectionHeader}>
                  <Typography.Title level={4} className={styles.sectionTitle}>
                    Пиковые часы
                  </Typography.Title>
                </div>
                <StatisticsPeakHours
                  peakHours={dashboardQuery.data.peakHours}
                />
              </section>

              <section className={styles.dashboardSection}>
                <div className={styles.sectionHeader}>
                  <Typography.Title level={4} className={styles.sectionTitle}>
                    Загрузка столов
                  </Typography.Title>
                </div>
                <StatisticsTableUtilization
                  tables={dashboardQuery.data.tableUtilization}
                />
              </section>
            </>
          )}
        </div>
      </div>
    </Card>
  );
};

export default StatisticsPage;
