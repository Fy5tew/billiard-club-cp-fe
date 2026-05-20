import { PRICE_SYMBOL } from '@/constants/content.constants';

export const toFiniteNumber = (
  value: number | string | null | undefined,
): number | null => {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  const numericValue = Number(value);

  return Number.isFinite(numericValue) ? numericValue : null;
};

export const formatPriceValue = (
  value: number | string | null | undefined,
  precision = 2,
): string => {
  const numericValue = toFiniteNumber(value);

  if (numericValue === null) {
    return '0.00';
  }

  return numericValue.toFixed(precision);
};

export const formatPrice = (
  value: number | string | null | undefined,
  precision = 2,
): string => {
  return `${formatPriceValue(value, precision)} ${PRICE_SYMBOL}`;
};
