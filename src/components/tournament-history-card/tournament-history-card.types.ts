import type {
  TournamentDto,
  TournamentRegistrationDto,
} from '@/api/types/tournaments.types';

export type TournamentHistoryCardProps = {
  registration: TournamentRegistrationDto;
  tournament: TournamentDto | null;
  onOpen?: (registration: TournamentRegistrationDto) => void;
};
