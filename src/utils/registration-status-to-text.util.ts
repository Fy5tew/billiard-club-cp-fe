import {
  TournamentRegistrationStatus,
  type TournamentRegistrationStatus as TournamentRegistrationStatusValue,
} from '@/api/types/tournaments.types';

export const registrationStatusToText = (
  status: TournamentRegistrationStatusValue,
) => {
  switch (status) {
    case TournamentRegistrationStatus.Pending:
      return 'На рассмотрении';
    case TournamentRegistrationStatus.Approved:
      return 'Подтверждена';
    case TournamentRegistrationStatus.Rejected:
      return 'Отклонена';
    case TournamentRegistrationStatus.Cancelled:
      return 'Отменена';
    case TournamentRegistrationStatus.Attended:
      return 'Посетил';
    case TournamentRegistrationStatus.NoShow:
      return 'Не явился';
    default:
      return 'Неизвестно';
  }
};
