import type {
  UsersQueryParams,
  UserRole,
  UserStatus,
} from '@/api/types/users.types';
import {
  UserRole as UserRoleValue,
  UserStatus as UserStatusValue,
} from '@/api/types/users.types';
import {
  getOptionalEnumSearchParam,
  getOptionalStringSearchParam,
  setOptionalSearchParam,
} from '@/utils/search-params.util';

import type { UsersFiltersState } from './users.types';

export const getDefaultUsersFilters = (): UsersFiltersState => ({});

export const getUsersFiltersFromSearchParams = (
  searchParams: URLSearchParams,
): UsersFiltersState => {
  return {
    name: getOptionalStringSearchParam(searchParams, 'name'),
    surname: getOptionalStringSearchParam(searchParams, 'surname'),
    email: getOptionalStringSearchParam(searchParams, 'email'),
    role: getOptionalEnumSearchParam(
      searchParams,
      'role',
      Object.values(UserRoleValue) as UserRole[],
    ),
    status: getOptionalEnumSearchParam(
      searchParams,
      'status',
      Object.values(UserStatusValue) as UserStatus[],
    ),
  };
};

export const mapUsersFiltersToSearchParams = (
  filters: UsersFiltersState,
): URLSearchParams => {
  const searchParams = new URLSearchParams();

  setOptionalSearchParam(searchParams, 'name', filters.name);
  setOptionalSearchParam(searchParams, 'surname', filters.surname);
  setOptionalSearchParam(searchParams, 'email', filters.email);
  setOptionalSearchParam(searchParams, 'role', filters.role);
  setOptionalSearchParam(searchParams, 'status', filters.status);

  return searchParams;
};

export const mapUsersFiltersToQueryParams = (
  filters: UsersFiltersState,
): UsersQueryParams => {
  return {
    name: filters.name,
    surname: filters.surname,
    email: filters.email,
    role: filters.role,
    status: filters.status,
  };
};

export const hasUsersFilters = (filters: UsersFiltersState): boolean => {
  return Boolean(
    filters.name ||
      filters.surname ||
      filters.email ||
      filters.role !== undefined ||
      filters.status !== undefined,
  );
};
