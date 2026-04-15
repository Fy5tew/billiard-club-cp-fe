import {
  TournamentRegistrationStatus,
  type TournamentRegistrationStatus as TournamentRegistrationStatusValue,
} from '@/api/types/tournaments.types';

export const registrationStatusToColor = (
  status: TournamentRegistrationStatusValue,
) => {
  switch (status) {
    case TournamentRegistrationStatus.Pending:
      return 'gold';
    case TournamentRegistrationStatus.Approved:
      return 'success';
    case TournamentRegistrationStatus.Rejected:
      return 'error';
    case TournamentRegistrationStatus.Cancelled:
      return 'default';
    case TournamentRegistrationStatus.Attended:
      return 'cyan';
    case TournamentRegistrationStatus.NoShow:
      return 'volcano';
    default:
      return 'default';
  }
};
