import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { GuestRole, UserRole } from '@/api/types/users.types';

export type CurrentUserTournamentsPermissions = {
  canViewTournamentList: boolean;
  canViewTournamentDetails: boolean;
  canViewOwnTournamentRegistrations: boolean;
  canCreateTournament: boolean;
  canEditTournament: boolean;
  canPublishTournament: boolean;
  canCancelTournament: boolean;
  canCreateTournamentRegistration: boolean;
  canCreateTournamentRegistrationForUser: boolean;
  canCancelOwnTournamentRegistration: boolean;
  canManageTournamentRegistrations: boolean;
  canStartTournament: boolean;
  canCompleteTournament: boolean;
  canViewTournamentParticipants: boolean;
  canManageTournamentAttendance: boolean;
  canViewTournamentBracket: boolean;
  canCreateTournamentBracket: boolean;
  canEditTournamentBracketSeeding: boolean;
  canConfirmTournamentBracketSeeding: boolean;
  canSetTournamentMatchResult: boolean;
  canViewTournamentLeaderboard: boolean;
  canOpenTournamentParticipantProfile: boolean;
};

export type TournamentsPermission = keyof CurrentUserTournamentsPermissions;

const tournamentsRolesPermissions: Record<
  TournamentsPermission,
  UserRole | GuestRole
> = {
  canViewTournamentList: GuestRole,
  canViewTournamentDetails: GuestRole,
  canViewOwnTournamentRegistrations: UserRole.User,
  canCreateTournament: UserRole.Admin,
  canEditTournament: UserRole.Admin,
  canPublishTournament: UserRole.Admin,
  canCancelTournament: UserRole.Admin,
  canCreateTournamentRegistration: UserRole.User,
  canCreateTournamentRegistrationForUser: UserRole.Manager,
  canCancelOwnTournamentRegistration: UserRole.User,
  canManageTournamentRegistrations: UserRole.Manager,
  canStartTournament: UserRole.Manager,
  canCompleteTournament: UserRole.Manager,
  canViewTournamentParticipants: GuestRole,
  canManageTournamentAttendance: UserRole.Manager,
  canViewTournamentBracket: GuestRole,
  canCreateTournamentBracket: UserRole.Manager,
  canEditTournamentBracketSeeding: UserRole.Manager,
  canConfirmTournamentBracketSeeding: UserRole.Manager,
  canSetTournamentMatchResult: UserRole.Manager,
  canViewTournamentLeaderboard: GuestRole,
  canOpenTournamentParticipantProfile: UserRole.Manager,
};

export const useCurrentUserTournamentsPermissions =
  (): CurrentUserTournamentsPermissions => {
    const { data: currentUser } = useCurrentUser();
    const currentUserRole = currentUser?.role ?? GuestRole;
    const isUser = currentUserRole === UserRole.User;

    const permissions = Object.fromEntries(
      Object.entries(tournamentsRolesPermissions).map(([permission, role]) => [
        permission,
        currentUserRole >= role,
      ]),
    ) as CurrentUserTournamentsPermissions;

    return {
      ...permissions,
      canViewOwnTournamentRegistrations: isUser,
      canCreateTournamentRegistration: isUser,
      canCancelOwnTournamentRegistration: isUser,
    };
  };
