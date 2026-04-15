import {
  TournamentStatus,
  type TournamentStatus as TournamentStatusValue,
} from '@/api/types/tournaments.types';

export const tournamentStatusToColor = (status: TournamentStatusValue) => {
  switch (status) {
    case TournamentStatus.Draft:
      return 'default';
    case TournamentStatus.Published:
      return 'processing';
    case TournamentStatus.RegistrationClosed:
      return 'warning';
    case TournamentStatus.InProgress:
      return 'purple';
    case TournamentStatus.Completed:
      return 'success';
    case TournamentStatus.Cancelled:
      return 'error';
    default:
      return 'default';
  }
};
