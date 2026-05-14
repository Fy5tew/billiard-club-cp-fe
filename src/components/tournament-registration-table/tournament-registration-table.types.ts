import type {
  TournamentRegistrationDto,
  TournamentStatus,
} from '@/api/types/tournaments.types';
import type { UserResponseBody } from '@/api/types/users.types';

export type TournamentRegistrationTableProps = {
  registrations: TournamentRegistrationDto[];
  tournamentStatus: TournamentStatus;
  tournamentStartAt: string;
  maxParticipants: number;
  isLoading?: boolean;
  isActionLoading?: boolean;
  onApprove?: (registration: TournamentRegistrationDto) => void;
  onReject?: (registration: TournamentRegistrationDto) => void;
  onAttended?: (registration: TournamentRegistrationDto) => void;
  onNoShow?: (registration: TournamentRegistrationDto) => void;
  onUserClick?: (user: UserResponseBody) => void;
};
