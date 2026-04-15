import type { TournamentDto } from '@/api/types/tournaments.types';

export type TournamentCardProps = {
  tournament: TournamentDto;
  onClick?: (tournament: TournamentDto) => void;
};
