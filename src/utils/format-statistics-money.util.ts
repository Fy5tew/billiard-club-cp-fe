import { formatPrice } from './format-price.util';

export const formatStatisticsMoney = (
  value: number | string | null | undefined,
): string => {
  return formatPrice(value);
};
