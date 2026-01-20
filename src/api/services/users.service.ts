import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type { RequestOptions } from '../types/request.types';
import type { UserId, UserResponseBody } from '../types/users.types';

export class UsersService extends BaseService {
  public async getCurrentUser(options?: RequestOptions) {
    return await this.httpClient.get<UserResponseBody>(
      ApiPath.CURRENT_USER_PROFILE,
      options,
    );
  }

  public async updateCurrentUser() {}

  public async updateCurrentUserPhoto() {}

  public async deleteCurrentUser() {}

  public async getUserById(id: UserId, options?: RequestOptions) {
    return await this.httpClient.get<UserResponseBody>(
      ApiPath.USER_PROFILE.replace(':id', id),
      options,
    );
  }

  public async updateUserById() {}

  public async updateUserPhotoById() {}

  public async deleteUserById() {}
}
