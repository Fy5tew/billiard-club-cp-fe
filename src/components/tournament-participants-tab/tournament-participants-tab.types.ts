import type {
  TournamentBracketDto,
  TournamentId,
  TournamentStatus,
  TournamentUserResponseBody,
  UpdateTournamentParticipantAttendanceRequestBody,
} from '@/api/types/tournaments.types';

export type TournamentParticipantsTabProps = {
  tournamentId: TournamentId;
  tournamentStatus: TournamentStatus;
  bracket: TournamentBracketDto | null | undefined;
  canManageAttendance: boolean;
  canOpenProfile: boolean;
  currentUserId?: string | null;
  onUserClick?: (user: TournamentUserResponseBody) => void;
};

export type AttendanceStatusAction = {
  label: string;
  status: UpdateTournamentParticipantAttendanceRequestBody['status'];
};
