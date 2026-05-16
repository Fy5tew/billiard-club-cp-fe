import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useApi } from '@/api/contexts/api';
import type {
  TournamentId,
  TournamentRegistrationId,
  UpdateTournamentParticipantAttendanceRequestBody,
} from '@/api/types/tournaments.types';

import { invalidateTournamentQueries } from './invalidate-tournament-queries.util';

type UpdateTournamentParticipantAttendancePayload =
  UpdateTournamentParticipantAttendanceRequestBody & {
    tournamentId: TournamentId;
    registrationId: TournamentRegistrationId;
  };

export const useUpdateTournamentParticipantAttendance = () => {
  const queryClient = useQueryClient();
  const { tournamentsService } = useApi();

  return useMutation({
    mutationFn: async ({
      tournamentId,
      registrationId,
      status,
    }: UpdateTournamentParticipantAttendancePayload) => {
      return await tournamentsService.updateParticipantAttendance(
        tournamentId,
        registrationId,
        { status },
      );
    },
    onSuccess: async (_, payload) => {
      await invalidateTournamentQueries(queryClient, payload.tournamentId);
    },
  });
};
