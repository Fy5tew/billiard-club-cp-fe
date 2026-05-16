import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { RequestOptions } from '../types/request.types';
import type {
  CreateTournamentRegistrationDto,
  CreateTournamentDto,
  SetTournamentMatchResultRequestBody,
  TournamentBracketDto,
  TournamentDto,
  TournamentId,
  TournamentLeaderboardItemDto,
  TournamentParticipantDto,
  TournamentRegistrationDto,
  TournamentRegistrationId,
  TournamentsQueryParams,
  UpdateTournamentBracketSeedingRequestBody,
  UpdateTournamentParticipantAttendanceRequestBody,
  UpdateTournamentDto,
} from '../types/tournaments.types';

export class TournamentsService extends BaseService {
  public async getPublicList(
    params?: TournamentsQueryParams,
    options?: RequestOptions,
  ): Promise<TournamentDto[]> {
    return await this.httpClient.get<TournamentDto[]>(
      ApiPath.PUBLIC_TOURNAMENTS,
      { ...options, params },
    );
  }

  public async getList(
    params?: TournamentsQueryParams,
    options?: RequestOptions,
  ): Promise<TournamentDto[]> {
    return await this.httpClient.get<TournamentDto[]>(ApiPath.TOURNAMENTS, {
      ...options,
      params,
    });
  }

  public async getPublicById(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.get<TournamentDto>(
      ApiPath.PUBLIC_TOURNAMENT.replace(':id', id),
      options,
    );
  }

  public async getById(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.get<TournamentDto>(
      ApiPath.TOURNAMENT.replace(':id', id),
      options,
    );
  }

  public async create(
    data: CreateTournamentDto,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<CreateTournamentDto, TournamentDto>(
      ApiPath.TOURNAMENTS,
      data,
      options,
    );
  }

  public async update(
    id: TournamentId,
    data: UpdateTournamentDto,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.put<UpdateTournamentDto, TournamentDto>(
      ApiPath.TOURNAMENT.replace(':id', id),
      data,
      options,
    );
  }

  public async publish(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_PUBLISH.replace(':id', id),
      undefined,
      options,
    );
  }

  public async closeRegistration(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_CLOSE_REGISTRATION.replace(':id', id),
      undefined,
      options,
    );
  }

  public async openRegistration(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_OPEN_REGISTRATION.replace(':id', id),
      undefined,
      options,
    );
  }

  public async cancel(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_CANCEL.replace(':id', id),
      undefined,
      options,
    );
  }

  public async start(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_START.replace(':id', id),
      undefined,
      options,
    );
  }

  public async complete(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentDto> {
    return await this.httpClient.post<undefined, TournamentDto>(
      ApiPath.TOURNAMENT_COMPLETE.replace(':id', id),
      undefined,
      options,
    );
  }

  public async register(
    id: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTER.replace(':id', id),
      undefined,
      options,
    );
  }

  public async registerUser(
    id: TournamentId,
    data: CreateTournamentRegistrationDto,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<
      CreateTournamentRegistrationDto,
      TournamentRegistrationDto
    >(ApiPath.TOURNAMENT_REGISTER_MANUAL.replace(':id', id), data, options);
  }

  public async cancelRegistration(
    id: TournamentRegistrationId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTRATION_CANCEL.replace(':id', id),
      undefined,
      options,
    );
  }

  public async getMyRegistrations(
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto[]> {
    return await this.httpClient.get<TournamentRegistrationDto[]>(
      ApiPath.MY_TOURNAMENT_REGISTRATIONS,
      options,
    );
  }

  public async getRegistrations(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto[]> {
    return await this.httpClient.get<TournamentRegistrationDto[]>(
      ApiPath.TOURNAMENT_REGISTRATIONS.replace(':id', tournamentId),
      options,
    );
  }

  public async getParticipants(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentParticipantDto[]> {
    return await this.httpClient.get<TournamentParticipantDto[]>(
      ApiPath.TOURNAMENT_PARTICIPANTS.replace(':id', tournamentId),
      options,
    );
  }

  public async updateParticipantAttendance(
    tournamentId: TournamentId,
    registrationId: TournamentRegistrationId,
    data: UpdateTournamentParticipantAttendanceRequestBody,
    options?: RequestOptions,
  ): Promise<TournamentParticipantDto> {
    return await this.httpClient.patch<
      UpdateTournamentParticipantAttendanceRequestBody,
      TournamentParticipantDto
    >(
      ApiPath.TOURNAMENT_PARTICIPANT_ATTENDANCE.replace(
        ':id',
        tournamentId,
      ).replace(':registrationId', registrationId),
      data,
      options,
    );
  }

  public async getBracket(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto | null> {
    return await this.httpClient.get<TournamentBracketDto | null>(
      ApiPath.TOURNAMENT_BRACKET.replace(':id', tournamentId),
      options,
    );
  }

  public async createBracket(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto> {
    return await this.httpClient.post<undefined, TournamentBracketDto>(
      ApiPath.TOURNAMENT_BRACKET.replace(':id', tournamentId),
      undefined,
      options,
    );
  }

  public async randomizeBracketSeeding(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto> {
    return await this.httpClient.post<undefined, TournamentBracketDto>(
      ApiPath.TOURNAMENT_BRACKET_RANDOMIZE.replace(':id', tournamentId),
      undefined,
      options,
    );
  }

  public async updateBracketSeeding(
    tournamentId: TournamentId,
    data: UpdateTournamentBracketSeedingRequestBody,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto> {
    return await this.httpClient.patch<
      UpdateTournamentBracketSeedingRequestBody,
      TournamentBracketDto
    >(
      ApiPath.TOURNAMENT_BRACKET_SEEDING.replace(':id', tournamentId),
      data,
      options,
    );
  }

  public async confirmBracketSeeding(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto> {
    return await this.httpClient.post<undefined, TournamentBracketDto>(
      ApiPath.TOURNAMENT_BRACKET_CONFIRM.replace(':id', tournamentId),
      undefined,
      options,
    );
  }

  public async setMatchResult(
    tournamentId: TournamentId,
    matchId: string,
    data: SetTournamentMatchResultRequestBody,
    options?: RequestOptions,
  ): Promise<TournamentBracketDto> {
    return await this.httpClient.patch<
      SetTournamentMatchResultRequestBody,
      TournamentBracketDto
    >(
      ApiPath.TOURNAMENT_MATCH_RESULT.replace(':id', tournamentId).replace(
        ':matchId',
        matchId,
      ),
      data,
      options,
    );
  }

  public async getLeaderboard(
    tournamentId: TournamentId,
    options?: RequestOptions,
  ): Promise<TournamentLeaderboardItemDto[]> {
    return await this.httpClient.get<TournamentLeaderboardItemDto[]>(
      ApiPath.TOURNAMENT_LEADERBOARD.replace(':id', tournamentId),
      options,
    );
  }

  public async approveRegistration(
    id: TournamentRegistrationId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTRATION_APPROVE.replace(':id', id),
      undefined,
      options,
    );
  }

  public async rejectRegistration(
    id: TournamentRegistrationId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTRATION_REJECT.replace(':id', id),
      undefined,
      options,
    );
  }

  public async markAttended(
    id: TournamentRegistrationId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTRATION_ATTENDED.replace(':id', id),
      undefined,
      options,
    );
  }

  public async markNoShow(
    id: TournamentRegistrationId,
    options?: RequestOptions,
  ): Promise<TournamentRegistrationDto> {
    return await this.httpClient.post<undefined, TournamentRegistrationDto>(
      ApiPath.TOURNAMENT_REGISTRATION_NO_SHOW.replace(':id', id),
      undefined,
      options,
    );
  }
}
