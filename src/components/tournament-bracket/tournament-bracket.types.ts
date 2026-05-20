import type { TournamentMatchDto } from '@/api/types/tournaments.types';

export type TournamentBracketProps = {
  currentUserId?: string | null;
  rounds: Array<{
    roundIndex: number;
    matches: TournamentMatchDto[];
  }>;
  canOpenProfile?: boolean;
  canSetResult?: boolean;
  onUserClick?: (user: NonNullable<TournamentMatchDto['participantA']>) => void;
  onSetResult?: (match: TournamentMatchDto) => void;
};
