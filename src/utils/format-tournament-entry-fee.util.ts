import { formatPrice, toFiniteNumber } from './format-price.util';

export const formatTournamentEntryFee = (
  entryFee: number | string | null | undefined,
) => {
  const numericEntryFee = toFiniteNumber(entryFee);

  if (numericEntryFee === 0) {
    return 'Бесплатно';
  }

  return formatPrice(entryFee);
};
