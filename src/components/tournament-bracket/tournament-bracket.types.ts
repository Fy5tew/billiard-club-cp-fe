import type { TournamentMatchDto } from '@/api/types/tournaments.types';

export type TournamentBracketProps = {
  currentUserId?: string | null;
  rounds: Array<{
    roundIndex: number;
    matches: TournamentMatchDto[];
  }>;
  canSetResult?: boolean;
  onSetResult?: (match: TournamentMatchDto) => void;
};
