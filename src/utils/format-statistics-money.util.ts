import { PRICE_SYMBOL } from '@/constants/content.constants';

export const formatStatisticsMoney = (value: number): string => {
  return `${value.toFixed(2)} ${PRICE_SYMBOL}`;
};
