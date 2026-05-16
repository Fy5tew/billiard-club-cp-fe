import type {
  TournamentDto,
  TournamentMatchDto,
} from '@/api/types/tournaments.types';

export type TournamentBracketTabProps = {
  tournament: TournamentDto;
  canCreateBracket: boolean;
  canEditSeeding: boolean;
  canConfirmSeeding: boolean;
  canSetMatchResult: boolean;
  currentUserId?: string | null;
  onBracketChange?: () => void;
};

export type MatchResultDraft = TournamentMatchDto | null;
