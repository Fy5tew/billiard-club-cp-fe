import { Button, Card, Flex, Modal } from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate, useSearchParams } from 'react-router';

import { useUsers } from '@/api/hooks/users/users.query';
import { FilterButton } from '@/components/filter-button';
import { PageHeader } from '@/components/page-header';
import { UsersTable } from '@/components/users-table';
import { AppRoute } from '@/constants/app-route.constants';
import { useListPageFilters } from '@/hooks/list-page-filters.hook';

import { UsersFilters } from './users-filters.component';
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
        body: {
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        },
      }}
    >
      <PageHeader
        eyebrow="Пользователи"
        title="Пользователи клуба"
        subtitle="Клиенты, сотрудники и быстрый доступ к профилям"
        actions={
          <FilterButton
            hasActiveFilters={hasUsersFilters(appliedFilters)}
            onClick={handleFiltersModalOpen}
          />
        }
      />
      <div className={styles.content}>
        {isUsersError ? (
          <h1>Не удалось загрузить пользователей</h1>
        ) : (
          <UsersTable
            users={users}
            isLoading={isUsersLoading}
            locale={{
              emptyText: hasUsersFilters(appliedFilters)
                ? 'По выбранным фильтрам ничего не найдено'
                : 'Пользователи не найдены',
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
