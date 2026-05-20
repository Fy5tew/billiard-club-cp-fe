import type {
  TournamentDto,
  TournamentMatchDto,
} from '@/api/types/tournaments.types';

export type TournamentBracketTabProps = {
  tournament: TournamentDto;
  canCreateBracket: boolean;
  canEditSeeding: boolean;
  canConfirmSeeding: boolean;
  canOpenProfile?: boolean;
  canSetMatchResult: boolean;
  currentUserId?: string | null;
  onUserClick?: (user: NonNullable<TournamentMatchDto['participantA']>) => void;
  onBracketChange?: () => void;
};

export type MatchResultDraft = TournamentMatchDto | null;
