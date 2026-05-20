import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type {
  BilliardTableId,
  BilliardTablePhotoId,
  BilliardTablesQueryParams,
  BilliardTableResponseBody,
  CreateBilliardTableRequestBody,
  ReorderBilliardTablePhotosRequestBody,
  SimplifiedBilliardTableResponseBody,
  UpdateBilliardTableRequestBody,
  UpdateBilliardTablePhotosRequestBody,
  UpdateBilliardTableStatusRequestBody,
} from '../types/billiard-tables.types';
import type { RequestOptions } from '../types/request.types';

export class BilliardTablesService extends BaseService {
  public async createTable(
    data: CreateBilliardTableRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.post<
      CreateBilliardTableRequestBody,
      BilliardTableResponseBody
    >(ApiPath.TABLES, data, options);
  }

  public async getTables(
    params?: BilliardTablesQueryParams,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody[]> {
    return await this.httpClient.get<BilliardTableResponseBody[]>(
      ApiPath.TABLES,
      { ...options, params },
    );
  }

  public async getTablesSimplified(
    options?: RequestOptions,
  ): Promise<SimplifiedBilliardTableResponseBody[]> {
    return await this.httpClient.get<SimplifiedBilliardTableResponseBody[]>(
      ApiPath.TABLES_SIMPLIFIED,
      options,
    );
  }

  public async getTableById(
    id: BilliardTableId,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.get<BilliardTableResponseBody>(
      ApiPath.TABLE.replace(':id', id),
      options,
    );
  }

  public async updateTableById(
    id: BilliardTableId,
    data: UpdateBilliardTableRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.put<
      UpdateBilliardTableRequestBody,
      BilliardTableResponseBody
    >(ApiPath.TABLE.replace(':id', id), data, options);
  }

  public async updateTableStatusById(
    id: BilliardTableId,
    data: UpdateBilliardTableStatusRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.put<
      UpdateBilliardTableStatusRequestBody,
      BilliardTableResponseBody
    >(ApiPath.TABLE_STATUS.replace(':id', id), data, options);
  }

  public async deleteTableById(
    id: BilliardTableId,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.delete<BilliardTableResponseBody>(
      ApiPath.TABLE.replace(':id', id),
      options,
    );
  }

  public async uploadTablePhotos(
    id: BilliardTableId,
    files: File[],
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append('photos', file);
    });

    return await this.httpClient.post<FormData, BilliardTableResponseBody>(
      ApiPath.TABLE_PHOTOS.replace(':id', id),
      formData,
      {
        contentType: 'multipart/form-data',
        ...options,
      },
    );
  }

  public async deleteTablePhotoById(
    id: BilliardTableId,
    photoId: BilliardTablePhotoId,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.delete<BilliardTableResponseBody>(
      ApiPath.TABLE_PHOTO.replace(':id', id).replace(':photoId', photoId),
      options,
    );
  }

  public async updateTablePhotos(
    id: BilliardTableId,
    data: UpdateBilliardTablePhotosRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.put<
      UpdateBilliardTablePhotosRequestBody,
      BilliardTableResponseBody
    >(ApiPath.TABLE_PHOTOS.replace(':id', id), data, options);
  }

  public async reorderTablePhotos(
    id: BilliardTableId,
    data: ReorderBilliardTablePhotosRequestBody,
    options?: RequestOptions,
  ): Promise<BilliardTableResponseBody> {
    return await this.httpClient.put<
      ReorderBilliardTablePhotosRequestBody,
      BilliardTableResponseBody
    >(ApiPath.TABLE_PHOTOS_REORDER.replace(':id', id), data, options);
  }
}
