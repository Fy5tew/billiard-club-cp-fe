import dayjs, { type Dayjs } from 'dayjs';

type SearchParamEnumValue = number | string;

const SEARCH_PARAM_DATE_FORMAT = 'YYYY-MM-DD';

export const getOptionalStringSearchParam = (
  searchParams: URLSearchParams,
  key: string,
): string | undefined => {
  const value = searchParams.get(key)?.trim();

  return value ? value : undefined;
};

export const getOptionalNumberSearchParam = (
  searchParams: URLSearchParams,
  key: string,
): number | undefined => {
  const value = searchParams.get(key);

  if (!value) {
    return undefined;
  }

  const parsedValue = Number(value);

  return Number.isFinite(parsedValue) ? parsedValue : undefined;
};

export const getOptionalEnumSearchParam = <T extends SearchParamEnumValue>(
  searchParams: URLSearchParams,
  key: string,
  values: readonly T[],
): T | undefined => {
  const value = searchParams.get(key);

  if (value === null) {
    return undefined;
  }

  return values.find((item) => String(item) === value);
};

export const getOptionalDateSearchParam = (
  searchParams: URLSearchParams,
  key: string,
): Dayjs | undefined => {
  const value = searchParams.get(key);

  if (!value) {
    return undefined;
  }

  const parsedValue = dayjs(value);

  return parsedValue.isValid() ? parsedValue : undefined;
};

export const setOptionalSearchParam = (
  searchParams: URLSearchParams,
  key: string,
  value?: null | number | string,
): void => {
  if (value !== undefined && value !== null && value !== '') {
    searchParams.set(key, String(value));
  }
};

export const setOptionalDateSearchParam = (
  searchParams: URLSearchParams,
  key: string,
  value?: Dayjs,
): void => {
  if (value) {
    searchParams.set(key, value.format(SEARCH_PARAM_DATE_FORMAT));
  }
};
