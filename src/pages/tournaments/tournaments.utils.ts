import dayjs from 'dayjs';

import type {
  TournamentsQueryParams,
  TournamentStatus,
} from '@/api/types/tournaments.types';
import { TournamentStatus as TournamentStatusValue } from '@/api/types/tournaments.types';
import { normalizeNumericRange } from '@/utils/numeric-range-filter.util';
import {
  getOptionalDateSearchParam,
  getOptionalEnumSearchParam,
  getOptionalNumberSearchParam,
  getOptionalStringSearchParam,
  setOptionalDateSearchParam,
  setOptionalSearchParam,
} from '@/utils/search-params.util';

import type { TournamentsFiltersState } from './tournaments.types';

const DEFAULT_TOURNAMENT_STATUS = TournamentStatusValue.Published;

const getDateRange = (
  searchParams: URLSearchParams,
  fromKey: string,
  toKey: string,
): [import('dayjs').Dayjs, import('dayjs').Dayjs] | undefined => {
  const dateFrom = getOptionalDateSearchParam(searchParams, fromKey);
  const dateTo = getOptionalDateSearchParam(searchParams, toKey);

  return dateFrom && dateTo
    ? [dateFrom.startOf('day'), dateTo.endOf('day')]
    : undefined;
};

const mapDateRangeToQuery = (
  dateRange?: [import('dayjs').Dayjs, import('dayjs').Dayjs],
): { dateFrom?: string; dateTo?: string } => {
  return dateRange
    ? {
        dateFrom: dateRange[0].startOf('day').toDate().toISOString(),
        dateTo: dateRange[1].endOf('day').toDate().toISOString(),
      }
    : {};
};

export const getDefaultTournamentsFilters = (): TournamentsFiltersState => ({
  status: DEFAULT_TOURNAMENT_STATUS,
});

export const getTournamentsFiltersFromSearchParams = (
  searchParams: URLSearchParams,
  canSelectStatus: boolean,
): TournamentsFiltersState => {
  const { minValue: minEntryFee, maxValue: maxEntryFee } =
    normalizeNumericRange(
      getOptionalNumberSearchParam(searchParams, 'minEntryFee'),
      getOptionalNumberSearchParam(searchParams, 'maxEntryFee'),
    );

  return {
    status:
      (canSelectStatus
        ? getOptionalEnumSearchParam(
            searchParams,
            'status',
            Object.values(TournamentStatusValue) as TournamentStatus[],
          )
        : undefined) ?? DEFAULT_TOURNAMENT_STATUS,
    search: getOptionalStringSearchParam(searchParams, 'search'),
    startDateRange: getDateRange(searchParams, 'startDateFrom', 'startDateTo'),
    registrationDeadlineRange: getDateRange(
      searchParams,
      'registrationDeadlineFrom',
      'registrationDeadlineTo',
    ),
    minEntryFee,
    maxEntryFee,
  };
};

export const mapTournamentsFiltersToSearchParams = (
  filters: TournamentsFiltersState,
  canSelectStatus: boolean,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  if (canSelectStatus) {
    searchParams.set('status', String(filters.status));
  }

  setOptionalSearchParam(searchParams, 'search', filters.search);
  setOptionalDateSearchParam(
    searchParams,
    'startDateFrom',
    filters.startDateRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'startDateTo',
    filters.startDateRange?.[1],
  );
  setOptionalDateSearchParam(
    searchParams,
    'registrationDeadlineFrom',
    filters.registrationDeadlineRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'registrationDeadlineTo',
    filters.registrationDeadlineRange?.[1],
  );
  setOptionalSearchParam(searchParams, 'minEntryFee', filters.minEntryFee);
  setOptionalSearchParam(searchParams, 'maxEntryFee', filters.maxEntryFee);

  return searchParams;
};

export const mapTournamentsFiltersToQueryParams = (
  filters: TournamentsFiltersState,
  options: {
    canSelectStatus: boolean;
    restrictToOpenRegistration: boolean;
  },
): TournamentsQueryParams => {
  const startDateRange = mapDateRangeToQuery(filters.startDateRange);
  const registrationDeadlineRange = mapDateRangeToQuery(
    filters.registrationDeadlineRange,
  );
  const now = dayjs();
  const registrationDeadlineFrom = options.restrictToOpenRegistration
    ? now.toDate().toISOString()
    : registrationDeadlineRange.dateFrom;
  const startDateFrom = options.restrictToOpenRegistration
    ? now.toDate().toISOString()
    : startDateRange.dateFrom;

  return {
    search: filters.search,
    status: filters.status,
    startDateFrom,
    startDateTo: startDateRange.dateTo,
    registrationDeadlineFrom,
    registrationDeadlineTo: registrationDeadlineRange.dateTo,
    minEntryFee: filters.minEntryFee,
    maxEntryFee: filters.maxEntryFee,
  };
};

export const hasTournamentsAdditionalFilters = (
  filters: TournamentsFiltersState,
): boolean => {
  return Boolean(
    filters.search ||
      filters.startDateRange ||
      filters.registrationDeadlineRange ||
      filters.minEntryFee !== undefined ||
      filters.maxEntryFee !== undefined,
  );
};
