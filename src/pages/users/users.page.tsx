import { Button, Card, Flex, Modal, Typography } from 'antd';
import { useEffect, useMemo, useState, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useUsers } from '@/api/hooks/users/users.query';
import { FilterButton } from '@/components/filter-button';
import { UsersTable } from '@/components/users-table';
import { AppRoute } from '@/constants/app-route.constants';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';

import { UsersFilters } from './users-filters.component';
import { PAGE_SIZE } from './users.constants';
import styles from './users.styles.module.scss';
import {
  getDefaultUsersFilters,
  getUsersFiltersFromSearchParams,
  hasUsersFilters,
  mapUsersFiltersToQueryParams,
  mapUsersFiltersToSearchParams,
} from './users.utils';

export const UsersPage: FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchParamsString = searchParams.toString();
  const appliedFilters = useMemo(
    () =>
      getUsersFiltersFromSearchParams(new URLSearchParams(searchParamsString)),
    [searchParamsString],
  );
  const {
    draftFilters,
    isFiltersModalOpen,
    setDraftFilters,
    handleFiltersApply,
    handleFiltersModalClose,
    handleFiltersModalOpen,
    handleFiltersReset,
  } = useListPageFilters({
    appliedFilters,
    getDefaultFilters: getDefaultUsersFilters,
    mapFiltersToSearchParams: mapUsersFiltersToSearchParams,
    setSearchParams,
  });
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [appliedFilters]);

  const queryParams = useMemo(
    () => mapUsersFiltersToQueryParams(appliedFilters),
    [appliedFilters],
  );
  const usersQuery = useUsers(queryParams);
  const users = usersQuery.data ?? [];
  const isUsersLoading = usersQuery.isFetching;
  const isUsersError = usersQuery.isError && !usersQuery.data;

  const handleNameChange = (name?: string) => {
    setDraftFilters((current) => ({ ...current, name }));
  };

  const handleSurnameChange = (surname?: string) => {
    setDraftFilters((current) => ({ ...current, surname }));
  };

  const handleEmailChange = (email?: string) => {
    setDraftFilters((current) => ({ ...current, email }));
  };

  const handleRoleChange = (role?: number) => {
    setDraftFilters((current) => ({
      ...current,
      role: role as typeof current.role,
    }));
  };

  const handleStatusChange = (status?: number) => {
    setDraftFilters((current) => ({
      ...current,
      status: status as typeof current.status,
    }));
  };

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large" className={styles.header}>
        <Typography.Title style={{ margin: 0 }}>Пользователи</Typography.Title>
        <FilterButton
          hasActiveFilters={hasUsersFilters(appliedFilters)}
          onClick={handleFiltersModalOpen}
        />
      </Flex>
      <div className={styles.content}>
        {isUsersError ? (
          <h1>Something went wrong</h1>
        ) : (
          <UsersTable
            users={users}
            isLoading={isUsersLoading}
            locale={{
              emptyText: hasUsersFilters(appliedFilters)
                ? 'По выбранным фильтрам ничего не найдено'
                : 'Пользователи не найдены',
            }}
            pagination={{
              current: currentPage,
              pageSize: PAGE_SIZE,
              hideOnSinglePage: true,
              onChange: (page) => setCurrentPage(page),
            }}
            onRow={
              isUsersLoading
                ? undefined
                : ({ id }) => ({
                    onClick: () => navigate(AppRoute.USER.replace(':id', id)),
                    style: { cursor: 'pointer' },
                  })
            }
          />
        )}
      </div>
      <Modal
        open={isFiltersModalOpen}
        title="Фильтры"
        width={640}
        footer={
          <Flex justify="space-between" gap="small">
            <Button danger onClick={handleFiltersReset}>
              Сбросить
            </Button>
            <Flex gap="small">
              <Button onClick={handleFiltersModalClose}>Отмена</Button>
              <Button type="primary" onClick={handleFiltersApply}>
                Применить
              </Button>
            </Flex>
          </Flex>
        }
        onCancel={handleFiltersModalClose}
      >
        <UsersFilters
          filters={draftFilters}
          onNameChange={handleNameChange}
          onSurnameChange={handleSurnameChange}
          onEmailChange={handleEmailChange}
          onRoleChange={handleRoleChange}
          onStatusChange={handleStatusChange}
        />
      </Modal>
    </Card>
  );
};
