import {
  TournamentStatus,
  type TournamentStatus as TournamentStatusValue,
} from '@/api/types/tournaments.types';

export const tournamentStatusToText = (status: TournamentStatusValue) => {
  switch (status) {
    case TournamentStatus.Draft:
      return 'Черновик';
    case TournamentStatus.Published:
      return 'Открыта регистрация';
    case TournamentStatus.RegistrationClosed:
      return 'Регистрация закрыта';
    case TournamentStatus.InProgress:
      return 'Идёт турнир';
    case TournamentStatus.Completed:
      return 'Завершён';
    case TournamentStatus.Cancelled:
      return 'Отменён';
    default:
      return 'Неизвестно';
  }
};
