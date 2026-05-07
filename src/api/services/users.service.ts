import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { RequestOptions } from '../types/request.types';
import type {
  SimplifiedUserResponseBody,
  UpdateProfileRequestBody,
  UpdateUserRequestBody,
  UserId,
  UsersQueryParams,
  UserResponseBody,
} from '../types/users.types';

export class UsersService extends BaseService {
  public async getCurrentUser(options?: RequestOptions) {
    return await this.httpClient.get<UserResponseBody>(
      ApiPath.CURRENT_USER_PROFILE,
      options,
    );
  }

  public async updateCurrentUser(
    data: UpdateProfileRequestBody,
    options?: RequestOptions,
  ) {
    return await this.httpClient.put<
      UpdateProfileRequestBody,
      UserResponseBody
    >(ApiPath.CURRENT_USER_PROFILE, data, options);
  }

  public async updateCurrentUserPhoto(file: File, options?: RequestOptions) {
    const formData = new FormData();
    formData.append('file', file);

    return await this.httpClient.post<FormData, UserResponseBody>(
      ApiPath.CURRENT_USER_PROFILE_PHOTO,
      formData,
      {
        contentType: 'multipart/form-data',
        ...options,
      },
    );
  }

  public async deleteCurrentUserPhoto(options?: RequestOptions) {
    return await this.httpClient.delete<UserResponseBody>(
      ApiPath.CURRENT_USER_PROFILE_PHOTO,
      options,
    );
  }

  public async deleteCurrentUser(options?: RequestOptions) {
    return await this.httpClient.delete<UserResponseBody>(
      ApiPath.CURRENT_USER_PROFILE,
      options,
    );
  }

  public async getUserById(id: UserId, options?: RequestOptions) {
    return await this.httpClient.get<UserResponseBody>(
      ApiPath.USER_PROFILE.replace(':id', id),
      options,
    );
  }

  public async updateUserById(
    id: UserId,
    data: UpdateUserRequestBody,
    options?: RequestOptions,
  ) {
    return await this.httpClient.put<UpdateUserRequestBody, UserResponseBody>(
      ApiPath.USER_PROFILE.replace(':id', id),
      data,
      options,
    );
  }

  public async updateUserPhotoById(
    id: UserId,
    file: File,
    options?: RequestOptions,
  ) {
    const formData = new FormData();
    formData.append('file', file);

    return await this.httpClient.post<FormData, UserResponseBody>(
      ApiPath.USER_PROFILE_PHOTO.replace(':id', id),
      formData,
      {
        contentType: 'multipart/form-data',
        ...options,
      },
    );
  }

  public async deleteUserPhotoById(id: UserId, options?: RequestOptions) {
    return await this.httpClient.delete<UserResponseBody>(
      ApiPath.USER_PROFILE_PHOTO.replace(':id', id),
      options,
    );
  }

  public async deleteUserById(id: UserId, options?: RequestOptions) {
    return await this.httpClient.delete<UserResponseBody>(
      ApiPath.USER_PROFILE.replace(':id', id),
      options,
    );
  }

  public async getUsers(params?: UsersQueryParams, options?: RequestOptions) {
    return await this.httpClient.get<UserResponseBody[]>(ApiPath.USERS, {
      ...options,
      params,
    });
  }

  public async getUsersSimplified(options?: RequestOptions) {
    return await this.httpClient.get<SimplifiedUserResponseBody[]>(
      ApiPath.USERS_SIMPLIFIED,
      options,
    );
  }
}
