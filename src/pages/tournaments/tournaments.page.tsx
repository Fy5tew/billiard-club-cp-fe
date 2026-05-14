import { Button, Card, Flex, List, Modal, Typography } from 'antd';
import { Tabs, type TabsProps } from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useTournaments } from '@/api/hooks/tournaments/tournaments.query';
import {
  TournamentStatus,
  type TournamentDto,
} from '@/api/types/tournaments.types';
import { CardGridSkeleton } from '@/components/content-skeletons';
import { FilterButton } from '@/components/filter-button';
import { TournamentCard } from '@/components/tournament-card';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';
import {
  isValidMaxRangeValue,
  isValidMinRangeValue,
} from '@/utils/numeric-range-filter.util';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import TournamentsFilters from './tournaments-filters.component';
import styles from './tournaments.styles.module.scss';
import {
  getDefaultTournamentsFilters,
  getTournamentsFiltersFromSearchParams,
  hasTournamentsAdditionalFilters,
  mapTournamentsFiltersToQueryParams,
  mapTournamentsFiltersToSearchParams,
} from './tournaments.utils';

const TABS_PUBLIC: TabsProps['items'] = [
  {
    key: String(TournamentStatus.Cancelled),
    label: tournamentStatusToText(TournamentStatus.Cancelled),
  },
  {
    key: String(TournamentStatus.Published),
    label: tournamentStatusToText(TournamentStatus.Published),
  },
  {
    key: String(TournamentStatus.RegistrationClosed),
    label: tournamentStatusToText(TournamentStatus.RegistrationClosed),
  },
  {
    key: String(TournamentStatus.InProgress),
    label: tournamentStatusToText(TournamentStatus.InProgress),
  },
  {
    key: String(TournamentStatus.Completed),
    label: tournamentStatusToText(TournamentStatus.Completed),
  },
];

const TABS_PRIVATE: TabsProps['items'] = [
  {
    key: String(TournamentStatus.Cancelled),
    label: tournamentStatusToText(TournamentStatus.Cancelled),
  },
  {
    key: String(TournamentStatus.Draft),
    label: tournamentStatusToText(TournamentStatus.Draft),
  },
  {
    key: String(TournamentStatus.Published),
    label: tournamentStatusToText(TournamentStatus.Published),
  },
  {
    key: String(TournamentStatus.RegistrationClosed),
    label: tournamentStatusToText(TournamentStatus.RegistrationClosed),
  },
  {
    key: String(TournamentStatus.InProgress),
    label: tournamentStatusToText(TournamentStatus.InProgress),
  },
  {
    key: String(TournamentStatus.Completed),
    label: tournamentStatusToText(TournamentStatus.Completed),
  },
];

const PUBLIC_ALLOWED_STATUSES: TournamentStatus[] = [
  TournamentStatus.Published,
  TournamentStatus.RegistrationClosed,
  TournamentStatus.InProgress,
  TournamentStatus.Completed,
  TournamentStatus.Cancelled,
];

export const TournamentsPage: FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const {
    canCreateTournament,
    canCreateTournamentRegistration,
    canManageTournamentRegistrations,
  } = useCurrentUserTournamentsPermissions();
  const canSelectStatus =
    canCreateTournament || canManageTournamentRegistrations;

  const appliedFilters = useMemo(() => {
    const raw = getTournamentsFiltersFromSearchParams(
      new URLSearchParams(searchParamsString),
      true,
    );

    if (canSelectStatus) {
      return raw;
    }

    return {
      ...raw,
      status: PUBLIC_ALLOWED_STATUSES.includes(raw.status)
        ? raw.status
        : TournamentStatus.Published,
    };
  }, [canSelectStatus, searchParamsString]);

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
    getDefaultFilters: getDefaultTournamentsFilters,
    mapFiltersToSearchParams: (filters) =>
      mapTournamentsFiltersToSearchParams(filters, true),
    setSearchParams,
  });

  const queryParams = useMemo(
    () =>
      mapTournamentsFiltersToQueryParams(appliedFilters, {
        canSelectStatus,
        restrictToOpenRegistration: canCreateTournamentRegistration,
      }),
    [appliedFilters, canCreateTournamentRegistration, canSelectStatus],
  );

  const tournamentsQuery = useTournaments(queryParams);
  const tournaments = tournamentsQuery.data ?? [];
  const isTournamentsLoading = tournamentsQuery.isFetching;
  const isError = tournamentsQuery.isError && !tournamentsQuery.data;

  const handleTournamentClick = ({ id }: TournamentDto) => {
    void navigate(AppRoute.TOURNAMENT.replace(':id', id));
  };

  const handleTabChange = (status: string) => {
    updateAppliedFilters({
      ...appliedFilters,
      status: Number(status) as TournamentStatus,
    });
  };

  const handleSearchChange = (search?: string) => {
    setDraftFilters((current) => ({ ...current, search }));
  };

  const handleStartDateRangeChange = (
    startDateRange?: typeof draftFilters.startDateRange,
  ) => {
    setDraftFilters((current) => ({ ...current, startDateRange }));
  };

  const handleRegistrationDeadlineRangeChange = (
    registrationDeadlineRange?: typeof draftFilters.registrationDeadlineRange,
  ) => {
    setDraftFilters((current) => ({
      ...current,
      registrationDeadlineRange,
    }));
  };

  const handleMinEntryFeeChange = (minEntryFee?: number) => {
    if (!isValidMinRangeValue(minEntryFee, draftFilters.maxEntryFee)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, minEntryFee }));
  };

  const handleMaxEntryFeeChange = (maxEntryFee?: number) => {
    if (!isValidMaxRangeValue(draftFilters.minEntryFee, maxEntryFee)) {
      return;
    }

    setDraftFilters((current) => ({ ...current, maxEntryFee }));
  };

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  const emptyTitle = hasTournamentsAdditionalFilters(appliedFilters)
    ? 'По выбранным фильтрам ничего не найдено'
    : 'Турниров пока нет';

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large">
        <Typography.Title>Турниры</Typography.Title>
        <Flex gap="small">
          <FilterButton
            hasActiveFilters={hasTournamentsAdditionalFilters(appliedFilters)}
            onClick={handleFiltersModalOpen}
          />
          {canCreateTournament && (
            <Button onClick={() => navigate(AppRoute.CREATE_TOURNAMENT)}>
              Создать турнир
            </Button>
          )}
        </Flex>
      </Flex>

      <Tabs
        items={canSelectStatus ? TABS_PRIVATE : TABS_PUBLIC}
        activeKey={String(appliedFilters.status)}
        onChange={handleTabChange}
      />

      <div className={styles.content}>
        <div className={styles.scrollArea}>
          {isTournamentsLoading ? (
            <CardGridSkeleton
              cardCount={6}
              cardHeight={208}
              grid={{
                gutter: 16,
                xs: 1,
                sm: 1,
                md: 2,
                lg: 2,
                xl: 3,
                xxl: 3,
              }}
            />
          ) : !tournaments.length ? (
            <Flex align="center" justify="center" className={styles.emptyState}>
              <Typography.Title level={3}>{emptyTitle}</Typography.Title>
            </Flex>
          ) : (
            <div className={styles.listWrap}>
              <List
                grid={{
                  gutter: 16,
                  xs: 1,
                  sm: 1,
                  md: 2,
                  lg: 2,
                  xl: 3,
                  xxl: 3,
                }}
                dataSource={tournaments}
                renderItem={(tournament) => (
                  <List.Item>
                    <TournamentCard
                      tournament={tournament}
                      onClick={handleTournamentClick}
                    />
                  </List.Item>
                )}
              />
            </div>
          )}
        </div>
      </div>

      <Modal
        open={isFiltersModalOpen}
        title="Фильтры"
        width={720}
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
        <TournamentsFilters
          filters={draftFilters}
          showRegistrationDeadlineRange={canSelectStatus}
          onSearchChange={handleSearchChange}
          onStartDateRangeChange={handleStartDateRangeChange}
          onRegistrationDeadlineRangeChange={
            handleRegistrationDeadlineRangeChange
          }
          onMinEntryFeeChange={handleMinEntryFeeChange}
          onMaxEntryFeeChange={handleMaxEntryFeeChange}
        />
      </Modal>
    </Card>
  );
};
