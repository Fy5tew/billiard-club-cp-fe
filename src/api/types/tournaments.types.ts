import type { EnumValue } from '@/types/utility.types';

import type {
  SimplifiedUserResponseBody,
  UserResponseBody,
} from './users.types';

export type TournamentUserResponseBody = Pick<
  SimplifiedUserResponseBody,
  'name' | 'surname'
> &
  Partial<Pick<SimplifiedUserResponseBody, 'id' | 'email'>>;

export type TournamentId = string;
export type TournamentRegistrationId = string;

export const TournamentStatus = {
  Draft: 0,
  Published: 1,
  RegistrationClosed: 2,
  InProgress: 3,
  Completed: 4,
  Cancelled: 5,
} as const;

export type TournamentStatus = EnumValue<typeof TournamentStatus>;

export const TournamentRegistrationStatus = {
  Pending: 0,
  Approved: 1,
  Rejected: 2,
  Cancelled: 3,
  Attended: 4,
  NoShow: 5,
} as const;

export type TournamentRegistrationStatus = EnumValue<
  typeof TournamentRegistrationStatus
>;

export type TournamentDto = {
  id: TournamentId;
  title: string;
  description: string | null;
  startAt: string;
  endAt: string;
  registrationDeadline: string;
  maxParticipants: number;
  entryFee: number;
  status: TournamentStatus;
  format: string | null;
  rules: string | null;
  prizeDescription: string | null;
  publishedAt: string | null;
  approvedRegistrationsCount: number;
  pendingRegistrationsCount: number;
};

export type TournamentsQueryParams = Partial<{
  search: string;
  status: TournamentStatus;
  startDateFrom: string;
  startDateTo: string;
  registrationDeadlineFrom: string;
  registrationDeadlineTo: string;
  minEntryFee: number;
  maxEntryFee: number;
}>;

export type CreateTournamentDto = Pick<
  TournamentDto,
  | 'title'
  | 'description'
  | 'startAt'
  | 'endAt'
  | 'registrationDeadline'
  | 'maxParticipants'
  | 'entryFee'
  | 'format'
  | 'rules'
  | 'prizeDescription'
>;

export type UpdateTournamentDto = Partial<CreateTournamentDto>;

export type CreateTournamentRegistrationDto = {
  userId: string;
};

export type TournamentRegistrationDto = {
  id: TournamentRegistrationId;
  tournamentId: TournamentId;
  userId: string;
  status: TournamentRegistrationStatus;
  createdAt: string;
  approvedRegistrationsCount: number;
  pendingRegistrationsCount: number;
  user: UserResponseBody | null;
  tournament?: TournamentDto | null;
};

export const TournamentBracketStatus = {
  Seeding: 'Seeding',
  Active: 'Active',
  Completed: 'Completed',
} as const;

export type TournamentBracketStatus = EnumValue<typeof TournamentBracketStatus>;

export const TournamentMatchStatus = {
  Pending: 'Pending',
  Ready: 'Ready',
  Completed: 'Completed',
} as const;

export type TournamentMatchStatus = EnumValue<typeof TournamentMatchStatus>;

export const TournamentMatchWinReason = {
  Normal: 'Normal',
  Bye: 'Bye',
  Technical: 'Technical',
} as const;

export type TournamentMatchWinReason = EnumValue<
  typeof TournamentMatchWinReason
>;

export const TournamentMatchSlot = {
  A: 'A',
  B: 'B',
} as const;

export type TournamentMatchSlot = EnumValue<typeof TournamentMatchSlot>;

export type TournamentParticipantDto = {
  registrationId: TournamentRegistrationId;
  tournamentId: TournamentId;
  userId: string | null;
  user?: TournamentUserResponseBody | null;
  status: TournamentRegistrationStatus;
  createdAt: string;
};

export type TournamentMatchDto = {
  id: string;
  roundIndex: number;
  matchIndex: number;
  participantAUserId: string | null;
  participantBUserId: string | null;
  participantA?: TournamentUserResponseBody | null;
  participantB?: TournamentUserResponseBody | null;
  scoreA: number | null;
  scoreB: number | null;
  winnerUserId: string | null;
  loserUserId: string | null;
  winnerSlot?: TournamentMatchSlot | null;
  nextMatchId?: string | null;
  nextSlot?: TournamentMatchSlot | null;
  status: TournamentMatchStatus;
  winReason: TournamentMatchWinReason | null;
};

export type TournamentBracketRoundDto = {
  roundIndex: number;
  matches: TournamentMatchDto[];
};

export type TournamentBracketDto = {
  id: string;
  tournamentId: TournamentId;
  size: number;
  status: TournamentBracketStatus;
  rounds: TournamentBracketRoundDto[];
};

export type TournamentLeaderboardItemDto = {
  userId: string | null;
  user?: TournamentUserResponseBody | null;
  place: number;
  matchesPlayed: number;
  wins: number;
  losses: number;
  scoreFor: number;
  scoreAgainst: number;
  scoreDiff: number;
};

export type UpdateTournamentParticipantAttendanceRequestBody = {
  status:
    | typeof TournamentRegistrationStatus.Approved
    | typeof TournamentRegistrationStatus.Attended
    | typeof TournamentRegistrationStatus.NoShow;
};

export type UpdateTournamentBracketSeedingRequestBody = {
  slots: Array<{
    matchId: string;
    slot: TournamentMatchSlot;
    userId: string | null;
  }>;
};

export type SetTournamentMatchResultRequestBody = {
  winnerUserId: string;
  scoreA: number;
  scoreB: number;
  winReason?:
    | typeof TournamentMatchWinReason.Normal
    | typeof TournamentMatchWinReason.Technical;
};
