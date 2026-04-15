import { PRICE_SYMBOL } from '@/constants/content.constants';

export const formatTournamentEntryFee = (entryFee: number) => {
  if (entryFee === 0) {
    return 'Бесплатно';
  }

  return `${entryFee.toFixed(2)} ${PRICE_SYMBOL}`;
};
