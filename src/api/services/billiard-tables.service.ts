import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type {
  BilliardTableId,
  BilliardTableResponse,
  CreateBilliardTableRequestBody,
  UpdateBilliardTableRequestBody,
  UpdateBilliardTableStatusRequestBody,
} from '../types/billiard-tables.types';
import type { RequestOptions } from '../types/request.types';

export class BilliardTablesService extends BaseService {
  public async createTable(
    data: CreateBilliardTableRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponse> {
    return await this.httpClient.post<
      CreateBilliardTableRequestBody,
      BilliardTableResponse
    >(ApiPath.TABLES, data, options);
  }

  public async getTables(
    options?: RequestOptions,
  ): Promise<BilliardTableResponse[]> {
    return await this.httpClient.get<BilliardTableResponse[]>(
      ApiPath.TABLES,
      options,
    );
  }

  public async getTableById(
    id: BilliardTableId,
    options?: RequestOptions,
  ): Promise<BilliardTableResponse> {
    return await this.httpClient.get<BilliardTableResponse>(
      ApiPath.TABLE.replace(':id', id),
      options,
    );
  }

  public async updateTableById(
    id: BilliardTableId,
    data: UpdateBilliardTableRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponse> {
    return await this.httpClient.put<
      UpdateBilliardTableRequestBody,
      BilliardTableResponse
    >(ApiPath.TABLE.replace(':id', id), data, options);
  }

  public async updateTableStatusById(
    id: BilliardTableId,
    data: UpdateBilliardTableStatusRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponse> {
    return await this.httpClient.put<
      UpdateBilliardTableStatusRequestBody,
      BilliardTableResponse
    >(ApiPath.TABLE_STATUS.replace(':id', id), data, options);
  }

  public async deleteTableById(
    id: BilliardTableId,
    options?: RequestOptions,
  ): Promise<BilliardTableResponse> {
    return await this.httpClient.delete<BilliardTableResponse>(
      ApiPath.TABLE.replace(':id', id),
      options,
    );
  }
}
