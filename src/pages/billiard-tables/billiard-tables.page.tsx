import {
  Button,
  Card,
  Flex,
  List,
  Modal,
  Tabs,
  Typography,
  type TabsProps,
} from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useBilliardTables } from '@/api/hooks/billiard_tables/billiard-tables.query';
import {
  BilliardTableStatus,
  BilliardTableType,
  type BilliardTableResponseBody,
} from '@/api/types/billiard-tables.types';
import { BilliardTableCard } from '@/components/billiard-table-card';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { FilterButton } from '@/components/filter-button';
import { PageHeader } from '@/components/page-header';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserBilliardTablesPermissions } from '@/hooks/current-user-billiard-tables-permissions.hook';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';
import { billiardTableStatusToText } from '@/utils/billiard-table-status-to-text.util';
import { billiardTableTypeToText } from '@/utils/billiard-table-type-to-text.util';
import {
  isValidMaxRangeValue,
  isValidMinRangeValue,
} from '@/utils/numeric-range-filter.util';

import { BilliardTablesFilters } from './billiard-tables-filters.component';
import styles from './billiard-tables.styles.module.scss';
import {
  getBilliardTablesFiltersFromSearchParams,
  getDefaultBilliardTablesFilters,
  hasBilliardTablesAdditionalFilters,
  mapBilliardTablesFiltersToQueryParams,
  mapBilliardTablesFiltersToSearchParams,
} from './billiard-tables.utils';

const TABS: TabsProps['items'] = [
  {
    key: BilliardTableStatus.Maintenance,
    label: billiardTableStatusToText(BilliardTableStatus.Maintenance),
  },
  {
    key: BilliardTableStatus.Blocked,
    label: billiardTableStatusToText(BilliardTableStatus.Blocked),
  },
  {
    key: BilliardTableStatus.Available,
    label: billiardTableStatusToText(BilliardTableStatus.Available),
  },
];

const TYPE_ORDER: BilliardTableType[] = [
  BilliardTableType.POOL,
  BilliardTableType.SNOOKER,
  BilliardTableType.RUSSIAN_BILLIARDS,
  BilliardTableType.CAROM,
  BilliardTableType.ENGLISH_BILLIARDS,
];

type TablesSection = {
  type: BilliardTableType;
  tables: BilliardTableResponseBody[];
};

const groupTablesByType = (
  tables: BilliardTableResponseBody[],
): TablesSection[] => {
  return TYPE_ORDER.map((type) => ({
    type,
    tables: tables.filter((table) => table.type === type),
  })).filter((section) => section.tables.length > 0);
};

export const BilliardTablesPage: FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const { canCreateTable, canViewBlockedTables } =
    useCurrentUserBilliardTablesPermissions();
  const appliedFilters = useMemo(
    () =>
      getBilliardTablesFiltersFromSearchParams(
        new URLSearchParams(searchParamsString),
        canViewBlockedTables,
      ),
    [canViewBlockedTables, searchParamsString],
  );
  const {
    draftFilters,
    isFiltersModalOpen,
    setDraftFilters,
    updateAppliedFilters,
    handleFiltersApply,
    handleFiltersModalClose,
    handleFiltersModalOpen,
    handleFiltersReset,
  } = useListPageFilters({
    appliedFilters,
    getDefaultFilters: getDefaultBilliardTablesFilters,
    mapFiltersToSearchParams: mapBilliardTablesFiltersToSearchParams,
    setSearchParams,
  });

  const queryParams = useMemo(
    () => mapBilliardTablesFiltersToQueryParams(appliedFilters),
    [appliedFilters],
  );
  const tablesQuery = useBilliardTables(queryParams);
  const sections = useMemo(
    () => groupTablesByType(tablesQuery.data ?? []),
    [tablesQuery.data],
  );
  const isTablesLoading = tablesQuery.isFetching;
  const isError = tablesQuery.isError && !tablesQuery.data;

  const handleCreateButtonClick = () => {
    void navigate(AppRoute.CREATE_BILLIARD_TABLE);
  };

  const handleCardClick = ({ id }: BilliardTableResponseBody) => {
    void navigate(AppRoute.BILLIARD_TABLE.replace(':id', id));
  };

  const handleTabChange = (status: string) => {
    updateAppliedFilters({
      ...appliedFilters,
      status: status as BilliardTableStatus,
    });
  };

  const handleSearchChange = (search?: string) => {
    setDraftFilters((current) => ({ ...current, search }));
  };

  const handleMinHourlyPriceChange = (minHourlyPrice?: number) => {
    if (!isValidMinRangeValue(minHourlyPrice, draftFilters.maxHourlyPrice)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, minHourlyPrice }));
  };

  const handleMaxHourlyPriceChange = (maxHourlyPrice?: number) => {
    if (!isValidMaxRangeValue(draftFilters.minHourlyPrice, maxHourlyPrice)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, maxHourlyPrice }));
  };

  if (isError) {
    return <h1>Не удалось загрузить столы</h1>;
  }

  const emptyTitle = hasBilliardTablesAdditionalFilters(appliedFilters)
    ? 'По выбранным фильтрам ничего не найдено'
    : 'Список столов пуст';

  return (
    <Card
      className={styles.panel}
      styles={{
        body: {
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: canViewBlockedTables ? 0 : '20px',
        },
      }}
    >
      <PageHeader
        eyebrow="Каталог"
        title="Бильярдные столы"
        subtitle="Полный список доступных столов"
        actions={
          <>
            <FilterButton
              hasActiveFilters={hasBilliardTablesAdditionalFilters(
                appliedFilters,
              )}
              onClick={handleFiltersModalOpen}
            />
            {canCreateTable && (
              <Button onClick={handleCreateButtonClick}>Создать стол</Button>
            )}
          </>
        }
      />

      {canViewBlockedTables && (
        <Tabs
          items={TABS}
          activeKey={appliedFilters.status}
          onChange={handleTabChange}
        />
      )}

      <div className={styles.content}>
        <div className={styles.scrollArea}>
          {isTablesLoading ? (
            <CardGridSkeleton
              cardCount={6}
              cardHeight={360}
              grid={{
                gutter: 16,
                xs: 1,
                sm: 2,
                md: 2,
                lg: 3,
                xl: 3,
                xxl: 3,
              }}
            />
          ) : !sections.length ? (
            <Flex align="center" justify="center" className={styles.emptyState}>
              <Typography.Title level={3}>{emptyTitle}</Typography.Title>
            </Flex>
          ) : (
            <Flex vertical gap={28}>
              {sections.map((section) => (
                <section key={section.type} className={styles.typeSection}>
                  <Typography.Title level={3} className={styles.sectionTitle}>
                    {billiardTableTypeToText(section.type)}
                  </Typography.Title>
                  <List
                    grid={{
                      gutter: 16,
                      xs: 1,
                      sm: 2,
                      md: 2,
                      lg: 3,
                      xl: 3,
                      xxl: 3,
                    }}
                    dataSource={section.tables}
                    renderItem={(table) => (
                      <List.Item>
                        <BilliardTableCard
                          table={table}
                          onClick={handleCardClick}
                        />
                      </List.Item>
                    )}
                  />
                </section>
              ))}
            </Flex>
          )}
        </div>
      </div>

      <Modal
        open={isFiltersModalOpen}
        title="Фильтры"
        width={640}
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
        <BilliardTablesFilters
          filters={draftFilters}
          onSearchChange={handleSearchChange}
          onMinHourlyPriceChange={handleMinHourlyPriceChange}
          onMaxHourlyPriceChange={handleMaxHourlyPriceChange}
        />
      </Modal>
    </Card>
  );
};
