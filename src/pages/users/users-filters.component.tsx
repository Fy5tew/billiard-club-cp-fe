import { Input, Select, Typography } from 'antd';
import type { FC } from 'react';

import { UserRole, UserStatus } from '@/api/types/users.types';
import styles from '@/components/list-filters/list-filters.styles.module.scss';
import { userRoleToText } from '@/utils/user-role-to-text.util';
import { userStatusToText } from '@/utils/user-status-to-text.util';

import type { UsersFiltersState } from './users.types';

type UsersFiltersProps = {
  filters: UsersFiltersState;
  onNameChange: (value?: string) => void;
  onSurnameChange: (value?: string) => void;
  onEmailChange: (value?: string) => void;
  onRoleChange: (value?: UserRole) => void;
  onStatusChange: (value?: UserStatus) => void;
};

export const UsersFilters: FC<UsersFiltersProps> = ({
  filters,
  onNameChange,
  onSurnameChange,
  onEmailChange,
  onRoleChange,
  onStatusChange,
}) => {
  const roleOptions = Object.values(UserRole).map((value) => ({
    label: userRoleToText(value),
    value,
  }));
  const statusOptions = Object.values(UserStatus).map((value) => ({
    label: userStatusToText(value),
    value,
  }));

  return (
    <section className={styles.panel}>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Имя</Typography.Text>
          <Input
            allowClear
            className={styles.control}
            placeholder="Поиск по имени"
            value={filters.name}
            onChange={(event) => onNameChange(event.target.value || undefined)}
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Фамилия</Typography.Text>
          <Input
            allowClear
            className={styles.control}
            placeholder="Поиск по фамилии"
            value={filters.surname}
            onChange={(event) =>
              onSurnameChange(event.target.value || undefined)
            }
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Email</Typography.Text>
          <Input
            allowClear
            className={styles.control}
            placeholder="Поиск по email"
            value={filters.email}
            onChange={(event) => onEmailChange(event.target.value || undefined)}
          />
        </label>
      </div>
      <div className={styles.fieldsGrid}>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Роль</Typography.Text>
          <Select
            allowClear
            className={styles.control}
            placeholder="Все роли"
            value={filters.role}
            options={roleOptions}
            onChange={(value) => onRoleChange(value)}
          />
        </label>
        <label className={styles.field}>
          <Typography.Text className={styles.label}>Статус</Typography.Text>
          <Select
            allowClear
            className={styles.control}
            placeholder="Все статусы"
            value={filters.status}
            options={statusOptions}
            onChange={(value) => onStatusChange(value)}
          />
        </label>
      </div>
    </section>
  );
};
