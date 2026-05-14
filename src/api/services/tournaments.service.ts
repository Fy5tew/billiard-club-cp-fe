import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { RequestOptions } from '../types/request.types';
import type {
  CreateTournamentRegistrationDto,
  CreateTournamentDto,
  TournamentDto,
  TournamentId,
  TournamentRegistrationDto,
  TournamentRegistrationId,
  TournamentsQueryParams,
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
