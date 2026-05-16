import type { TournamentRegistrationDto } from '@/api/types/tournaments.types';
import type { UserResponseBody } from '@/api/types/users.types';

export type TournamentRegistrationTableProps = {
  registrations: TournamentRegistrationDto[];
  tournamentStartAt: string;
  maxParticipants: number;
  isLoading?: boolean;
  isActionLoading?: boolean;
  onApprove?: (registration: TournamentRegistrationDto) => void;
  onReject?: (registration: TournamentRegistrationDto) => void;
  onUserClick?: (user: UserResponseBody) => void;
};
