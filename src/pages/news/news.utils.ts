import {
  NewsStatus,
  type ManageNewsQueryParams,
  type PublicNewsQueryParams,
} from '@/api/types/news.types';
import { AppRoute } from '@/constants/app-route.constants';
import {
  getOptionalEnumSearchParam,
  getOptionalStringSearchParam,
  setOptionalSearchParam,
} from '@/utils/search-params.util';

import type { NewsFiltersState } from './news.types';

export const getNewsFiltersFromSearchParams = (
  searchParams: URLSearchParams,
  canManageNews: boolean,
): NewsFiltersState => {
  const status = canManageNews
    ? (getOptionalEnumSearchParam(
        searchParams,
        'status',
        Object.values(NewsStatus),
      ) ?? NewsStatus.Published)
    : NewsStatus.Published;
  const tags =
    getOptionalStringSearchParam(searchParams, 'tags')
      ?.split(',')
      .map((tag) => tag.trim())
      .filter(Boolean) ?? [];

  return {
    status,
    search: getOptionalStringSearchParam(searchParams, 'search'),
    tags,
  };
};

export const mapNewsFiltersToSearchParams = (
  filters: NewsFiltersState,
  canManageNews: boolean,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  if (canManageNews) {
    searchParams.set('status', filters.status);
  }

  setOptionalSearchParam(searchParams, 'search', filters.search);
  setOptionalSearchParam(searchParams, 'tags', filters.tags.join(','));

  return searchParams;
};

export const mapNewsFiltersToPublicQuery = (
  filters: NewsFiltersState,
): PublicNewsQueryParams => ({
  search: filters.search,
  tags: filters.tags,
});

export const mapNewsFiltersToManageQuery = (
  filters: NewsFiltersState,
): ManageNewsQueryParams => ({
  ...mapNewsFiltersToPublicQuery(filters),
  status: filters.status,
});

export const hasNewsAdditionalFilters = (filters: NewsFiltersState): boolean =>
  Boolean(filters.search || filters.tags.length);

export const buildNewsListPathByTag = (
  tag: string,
  status?: NewsStatus,
): string => {
  const searchParams = new URLSearchParams();

  if (status) {
    searchParams.set('status', status);
  }

  setOptionalSearchParam(searchParams, 'tags', tag);

  const search = searchParams.toString();

  return search ? `${AppRoute.NEWS}?${search}` : AppRoute.NEWS;
};
