import { ApiPath } from '@/api/constants/api-path.constants';

import { BaseService } from './base.service';
import type {
  ActivateRequestBody,
  LoginRequestBody,
  RegisterRequestBody,
  TokensResponseBody,
} from '../types/auth.types';
import type { RequestOptions } from '../types/request.types';
import type { UserResponseBody } from '../types/users.types';

export class AuthService extends BaseService {
  public async register(
    data: RegisterRequestBody,
    options?: RequestOptions,
  ): Promise<UserResponseBody> {
    return await this.httpClient.post<RegisterRequestBody, UserResponseBody>(
      ApiPath.REGISTER,
      data,
      options,
    );
  }

  public async activate(
    data: ActivateRequestBody,
    options?: RequestOptions,
  ): Promise<void> {
    return await this.httpClient.post<ActivateRequestBody, void>(
      ApiPath.ACTIVATE,
      data,
      options,
    );
  }

  public async login(
    data: LoginRequestBody,
    options?: RequestOptions,
  ): Promise<TokensResponseBody> {
    return await this.httpClient.post<LoginRequestBody, TokensResponseBody>(
      ApiPath.LOGIN,
      data,
      options,
    );
  }

  public async refresh(options?: RequestOptions): Promise<TokensResponseBody> {
    return await this.httpClient.get(ApiPath.REFRESH, options);
  }

  public async logout(options?: RequestOptions): Promise<void> {
    return await this.httpClient.get(ApiPath.LOGOUT, options);
  }
}
