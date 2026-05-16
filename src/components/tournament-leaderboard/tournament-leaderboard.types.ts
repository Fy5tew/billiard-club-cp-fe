import type {
  TournamentLeaderboardItemDto,
  TournamentUserResponseBody,
} from '@/api/types/tournaments.types';

export type TournamentLeaderboardProps = {
  items: TournamentLeaderboardItemDto[];
  isLoading?: boolean;
  currentUserId?: string;
  bracketSize?: number;
  canOpenProfile?: boolean;
  onUserClick?: (user: TournamentUserResponseBody) => void;
};
