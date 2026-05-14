import type { EnumValue } from '@/types/utility.types';

import type { UserResponseBody } from './users.types';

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
};
