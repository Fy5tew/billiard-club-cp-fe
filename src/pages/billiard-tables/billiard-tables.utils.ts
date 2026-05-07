import type { BilliardTablesQueryParams } from '@/api/types/billiard-tables.types';
import {
  BilliardTableStatus,
  BilliardTableType,
} from '@/api/types/billiard-tables.types';
import { normalizeNumericRange } from '@/utils/numeric-range-filter.util';
import {
  getOptionalEnumSearchParam,
  getOptionalNumberSearchParam,
  getOptionalStringSearchParam,
  setOptionalSearchParam,
} from '@/utils/search-params.util';

import type { BilliardTablesFiltersState } from './billiard-tables.types';

const DEFAULT_TABLE_STATUS = BilliardTableStatus.Available;

const getAllowedStatuses = (
  canViewBlockedTables: boolean,
): BilliardTableStatus[] => {
  return canViewBlockedTables
    ? Object.values(BilliardTableStatus)
    : [BilliardTableStatus.Available];
};

export const getDefaultBilliardTablesFilters =
  (): BilliardTablesFiltersState => ({
    status: DEFAULT_TABLE_STATUS,
  });

export const getBilliardTablesFiltersFromSearchParams = (
  searchParams: URLSearchParams,
  canViewBlockedTables: boolean,
): BilliardTablesFiltersState => {
  const { minValue: minHourlyPrice, maxValue: maxHourlyPrice } =
    normalizeNumericRange(
      getOptionalNumberSearchParam(searchParams, 'minHourlyPrice'),
      getOptionalNumberSearchParam(searchParams, 'maxHourlyPrice'),
    );
  const status =
    getOptionalEnumSearchParam(
      searchParams,
      'status',
      getAllowedStatuses(canViewBlockedTables),
    ) ?? DEFAULT_TABLE_STATUS;

  return {
    status,
    search: getOptionalStringSearchParam(searchParams, 'search'),
    type: getOptionalEnumSearchParam(
      searchParams,
      'type',
      Object.values(BilliardTableType),
    ),
    minHourlyPrice,
    maxHourlyPrice,
  };
};

export const mapBilliardTablesFiltersToSearchParams = (
  filters: BilliardTablesFiltersState,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  searchParams.set('status', filters.status);
  setOptionalSearchParam(searchParams, 'search', filters.search);
  setOptionalSearchParam(searchParams, 'type', filters.type);
  setOptionalSearchParam(
    searchParams,
    'minHourlyPrice',
    filters.minHourlyPrice,
  );
  setOptionalSearchParam(
    searchParams,
    'maxHourlyPrice',
    filters.maxHourlyPrice,
  );

  return searchParams;
};

export const mapBilliardTablesFiltersToQueryParams = (
  filters: BilliardTablesFiltersState,
): BilliardTablesQueryParams => {
  return {
    status: filters.status,
    search: filters.search,
    type: filters.type,
    minHourlyPrice: filters.minHourlyPrice,
    maxHourlyPrice: filters.maxHourlyPrice,
  };
};

export const hasBilliardTablesAdditionalFilters = (
  filters: BilliardTablesFiltersState,
): boolean => {
  return Boolean(
    filters.search ||
      filters.type ||
      filters.minHourlyPrice !== undefined ||
      filters.maxHourlyPrice !== undefined,
  );
};
