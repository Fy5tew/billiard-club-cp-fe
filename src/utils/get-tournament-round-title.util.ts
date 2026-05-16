/**
 * Get localized tournament round title based on round index and total rounds
 * @param roundIndex - Current round index (1-based)
 * @param totalRounds - Total number of rounds in the bracket
 * @returns Localized round title
 */
export const getTournamentRoundTitle = (
  roundIndex: number,
  totalRounds: number,
): string => {
  const roundsFromEnd = totalRounds - roundIndex + 1;

  switch (roundsFromEnd) {
    case 1:
      return 'Финал';
    case 2:
      return 'Полуфинал';
    case 3:
      return 'Четвертьфинал';
    default: {
      const denominator = 2 ** (roundsFromEnd - 1);
      return `1/${denominator} финала`;
    }
  }
};
