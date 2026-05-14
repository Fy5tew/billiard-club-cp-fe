import { BaseService } from './base.service';
import { ApiPath } from '../constants/api-path.constants';
import type {
  CreateNewsDto,
  ManageNewsQueryParams,
  NewsDto,
  NewsId,
  PublicNewsQueryParams,
  UpdateNewsDto,
  UpdateNewsStatusDto,
} from '../types/news.types';
import type { RequestOptions } from '../types/request.types';

const serializeNewsQueryParams = (
  params?: PublicNewsQueryParams | ManageNewsQueryParams,
): string => {
  const searchParams = new URLSearchParams();

  if (!params) {
    return searchParams.toString();
  }

  if (params.search) {
    searchParams.set('search', params.search);
  }

  if (params.tags?.length) {
    searchParams.set('tags', params.tags.join(','));
  }

  if ('status' in params && params.status) {
    searchParams.set('status', params.status);
  }

  return searchParams.toString();
};

export class NewsService extends BaseService {
  public async getPublicList(
    params?: PublicNewsQueryParams,
    options?: RequestOptions,
  ): Promise<NewsDto[]> {
    return await this.httpClient.get<NewsDto[]>(ApiPath.NEWS, {
      ...options,
      params,
      paramsSerializer: () => serializeNewsQueryParams(params),
    });
  }

  public async getPublicById(
    id: NewsId,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.get<NewsDto>(
      ApiPath.NEWS_ITEM.replace(':id', id),
      options,
    );
  }

  public async getPublicTags(options?: RequestOptions): Promise<string[]> {
    return await this.httpClient.get<string[]>(ApiPath.NEWS_TAGS, options);
  }

  public async getManageList(
    params?: ManageNewsQueryParams,
    options?: RequestOptions,
  ): Promise<NewsDto[]> {
    return await this.httpClient.get<NewsDto[]>(ApiPath.MANAGE_NEWS, {
      ...options,
      params,
      paramsSerializer: () => serializeNewsQueryParams(params),
    });
  }

  public async getManageById(
    id: NewsId,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.get<NewsDto>(
      ApiPath.MANAGE_NEWS_ITEM.replace(':id', id),
      options,
    );
  }

  public async getManageTags(options?: RequestOptions): Promise<string[]> {
    return await this.httpClient.get<string[]>(
      ApiPath.MANAGE_NEWS_TAGS,
      options,
    );
  }

  public async create(
    data: CreateNewsDto,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.post<CreateNewsDto, NewsDto>(
      ApiPath.MANAGE_NEWS,
      data,
      options,
    );
  }

  public async update(
    id: NewsId,
    data: UpdateNewsDto,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.patch<UpdateNewsDto, NewsDto>(
      ApiPath.MANAGE_NEWS_ITEM.replace(':id', id),
      data,
      options,
    );
  }

  public async delete(id: NewsId, options?: RequestOptions): Promise<NewsDto> {
    return await this.httpClient.delete<NewsDto>(
      ApiPath.MANAGE_NEWS_ITEM.replace(':id', id),
      options,
    );
  }

  public async updateStatus(
    id: NewsId,
    data: UpdateNewsStatusDto,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.patch<UpdateNewsStatusDto, NewsDto>(
      ApiPath.MANAGE_NEWS_STATUS.replace(':id', id),
      data,
      options,
    );
  }

  public async updateCover(
    id: NewsId,
    file: File,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    const formData = new FormData();
    formData.append('file', file);

    return await this.httpClient.post<FormData, NewsDto>(
      ApiPath.MANAGE_NEWS_COVER.replace(':id', id),
      formData,
      {
        contentType: 'multipart/form-data',
        ...options,
      },
    );
  }

  public async deleteCover(
    id: NewsId,
    options?: RequestOptions,
  ): Promise<NewsDto> {
    return await this.httpClient.delete<NewsDto>(
      ApiPath.MANAGE_NEWS_COVER.replace(':id', id),
      options,
    );
  }
}
