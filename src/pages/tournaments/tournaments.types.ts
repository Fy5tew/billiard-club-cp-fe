import type { Dayjs } from 'dayjs';

import type { TournamentStatus } from '@/api/types/tournaments.types';

export type TournamentsFiltersState = {
  status: TournamentStatus;
  search?: string;
  startDateRange?: [Dayjs, Dayjs];
  registrationDeadlineRange?: [Dayjs, Dayjs];
  minEntryFee?: number;
  maxEntryFee?: number;
};
