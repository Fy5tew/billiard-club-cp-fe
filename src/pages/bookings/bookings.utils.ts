import type {
  BookingsQueryParams,
  BookingStatus,
} from '@/api/types/booking.types';
import { BookingStatus as BookingStatusValue } from '@/api/types/booking.types';
import { normalizeNumericRange } from '@/utils/numeric-range-filter.util';
import {
  getOptionalDateSearchParam,
  getOptionalEnumSearchParam,
  getOptionalNumberSearchParam,
  getOptionalStringSearchParam,
  setOptionalDateSearchParam,
  setOptionalSearchParam,
} from '@/utils/search-params.util';

import type { BookingsFiltersState } from './bookings.types';

const DEFAULT_BOOKING_STATUS = BookingStatusValue.Pending;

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

export const getDefaultBookingsFilters = (): BookingsFiltersState => ({
  status: DEFAULT_BOOKING_STATUS,
  includeOutdated: false,
});

export const getBookingsFiltersFromSearchParams = (
  searchParams: URLSearchParams,
): BookingsFiltersState => {
  const { minValue: minTotalCost, maxValue: maxTotalCost } =
    normalizeNumericRange(
      getOptionalNumberSearchParam(searchParams, 'minTotalCost'),
      getOptionalNumberSearchParam(searchParams, 'maxTotalCost'),
    );

  return {
    status:
      getOptionalEnumSearchParam(
        searchParams,
        'status',
        Object.values(BookingStatusValue) as BookingStatus[],
      ) ?? DEFAULT_BOOKING_STATUS,
    includeOutdated: searchParams.get('includeOutdated') === 'true',
    billiardTableId: getOptionalStringSearchParam(
      searchParams,
      'billiardTableId',
    ),
    userId: getOptionalStringSearchParam(searchParams, 'userId'),
    bookingDateRange: getDateRange(
      searchParams,
      'bookingDateFrom',
      'bookingDateTo',
    ),
    createdDateRange: getDateRange(searchParams, 'createdFrom', 'createdTo'),
    minTotalCost,
    maxTotalCost,
  };
};

export const mapBookingsFiltersToSearchParams = (
  filters: BookingsFiltersState,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  searchParams.set('status', String(filters.status));
  setOptionalSearchParam(
    searchParams,
    'includeOutdated',
    filters.includeOutdated ? 'true' : undefined,
  );
  setOptionalSearchParam(
    searchParams,
    'billiardTableId',
    filters.billiardTableId,
  );
  setOptionalSearchParam(searchParams, 'userId', filters.userId);
  setOptionalDateSearchParam(
    searchParams,
    'bookingDateFrom',
    filters.bookingDateRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'bookingDateTo',
    filters.bookingDateRange?.[1],
  );
  setOptionalDateSearchParam(
    searchParams,
    'createdFrom',
    filters.createdDateRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'createdTo',
    filters.createdDateRange?.[1],
  );
  setOptionalSearchParam(searchParams, 'minTotalCost', filters.minTotalCost);
  setOptionalSearchParam(searchParams, 'maxTotalCost', filters.maxTotalCost);

  return searchParams;
};

export const mapPartialBookingsFiltersToSearchParams = (
  filters: Partial<BookingsFiltersState>,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  if (filters.status !== undefined) {
    searchParams.set('status', String(filters.status));
  }

  setOptionalSearchParam(
    searchParams,
    'includeOutdated',
    filters.includeOutdated ? 'true' : undefined,
  );
  setOptionalSearchParam(
    searchParams,
    'billiardTableId',
    filters.billiardTableId,
  );
  setOptionalSearchParam(searchParams, 'userId', filters.userId);
  setOptionalDateSearchParam(
    searchParams,
    'bookingDateFrom',
    filters.bookingDateRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'bookingDateTo',
    filters.bookingDateRange?.[1],
  );
  setOptionalDateSearchParam(
    searchParams,
    'createdFrom',
    filters.createdDateRange?.[0],
  );
  setOptionalDateSearchParam(
    searchParams,
    'createdTo',
    filters.createdDateRange?.[1],
  );
  setOptionalSearchParam(searchParams, 'minTotalCost', filters.minTotalCost);
  setOptionalSearchParam(searchParams, 'maxTotalCost', filters.maxTotalCost);

  return searchParams;
};

export const mapBookingsFiltersToQueryParams = (
  filters: BookingsFiltersState,
): BookingsQueryParams => {
  const bookingDateRange = mapDateRangeToQuery(filters.bookingDateRange);
  const createdDateRange = mapDateRangeToQuery(filters.createdDateRange);

  return {
    status: filters.status,
    billiardTableId: filters.billiardTableId,
    userId: filters.userId,
    startDateFrom: bookingDateRange.dateFrom,
    startDateTo: bookingDateRange.dateTo,
    createdFrom: createdDateRange.dateFrom,
    createdTo: createdDateRange.dateTo,
    minTotalCost: filters.minTotalCost,
    maxTotalCost: filters.maxTotalCost,
  };
};

export const hasBookingsAdditionalFilters = (
  filters: BookingsFiltersState,
): boolean => {
  return Boolean(
    filters.includeOutdated ||
      filters.billiardTableId ||
      filters.userId ||
      filters.bookingDateRange ||
      filters.createdDateRange ||
      filters.minTotalCost !== undefined ||
      filters.maxTotalCost !== undefined,
  );
};
