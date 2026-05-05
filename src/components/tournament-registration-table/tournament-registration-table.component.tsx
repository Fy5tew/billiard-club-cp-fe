import {
  Button,
  Empty,
  Space,
  Table,
  Tag,
  Typography,
  type TableColumnsType,
} from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import {
  TournamentRegistrationStatus,
  TournamentStatus,
  type TournamentRegistrationDto,
} from '@/api/types/tournaments.types';
import type { UserResponseBody } from '@/api/types/users.types';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';
import { registrationStatusToText } from '@/utils/registration-status-to-text.util';

import styles from './tournament-registration-table.styles.module.scss';
import type { TournamentRegistrationTableProps } from './tournament-registration-table.types';

const REJECTABLE_REGISTRATION_STATUSES: TournamentRegistrationStatus[] = [
  TournamentRegistrationStatus.Pending,
  TournamentRegistrationStatus.Approved,
];

export const TournamentRegistrationTable: FC<
  TournamentRegistrationTableProps
> = ({
  registrations,
  tournamentStatus,
  registrationDeadline,
  isLoading,
  isActionLoading,
  onApprove,
  onReject,
  onAttended,
  onNoShow,
  onUserClick,
}) => {
  const isBeforeRegistrationDeadline =
    dayjs(registrationDeadline).isAfter(dayjs());
  const isTournamentInProgress =
    tournamentStatus === TournamentStatus.InProgress;

  const canApproveRegistration = (registration: TournamentRegistrationDto) => {
    return (
      isBeforeRegistrationDeadline &&
      registration.status === TournamentRegistrationStatus.Pending
    );
  };

  const canRejectRegistration = (registration: TournamentRegistrationDto) => {
    return (
      isBeforeRegistrationDeadline &&
      REJECTABLE_REGISTRATION_STATUSES.includes(registration.status)
    );
  };

  const canMarkAttendance = (registration: TournamentRegistrationDto) => {
    return (
      isTournamentInProgress &&
      registration.status === TournamentRegistrationStatus.Approved
    );
  };

  const columns: TableColumnsType<TournamentRegistrationDto> = [
    {
      title: 'Пользователь',
      dataIndex: 'user',
      key: 'user',
      width: '45%',
      sorter: (firstRegistration, secondRegistration) => {
        const firstUser = firstRegistration.user;
        const secondUser = secondRegistration.user;
        const firstValue = firstUser
          ? `${firstUser.surname} ${firstUser.name} ${firstUser.email}`
          : '';
        const secondValue = secondUser
          ? `${secondUser.surname} ${secondUser.name} ${secondUser.email}`
          : '';

        return firstValue.localeCompare(secondValue);
      },
      render: (user: UserResponseBody | null) => {
        if (!user) {
          return <Typography.Text type="secondary">Не найден</Typography.Text>;
        }

        return (
          <button
            className={styles.userCell}
            type="button"
            onClick={() => onUserClick?.(user)}
          >
            <Typography.Text strong>
              {user.surname} {user.name}
            </Typography.Text>
            <Typography.Text type="secondary">{user.email}</Typography.Text>
          </button>
        );
      },
    },
    {
      title: 'Дата заявки',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      sorter: (firstRegistration, secondRegistration) => {
        return (
          dayjs(firstRegistration.createdAt).valueOf() -
          dayjs(secondRegistration.createdAt).valueOf()
        );
      },
      render: (createdAt: string) => {
        return dayjs(createdAt).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm');
      },
    },
    {
      title: 'Статус',
      dataIndex: 'status',
      key: 'status',
      width: 160,
      sorter: (firstRegistration, secondRegistration) => {
        return firstRegistration.status - secondRegistration.status;
      },
      render: (status: TournamentRegistrationStatus) => (
        <Tag color={registrationStatusToColor(status)}>
          {registrationStatusToText(status)}
        </Tag>
      ),
    },
    {
      title: 'Действия',
      key: 'actions',
      width: 300,
      render: (_, registration) => (
        <Space className={styles.actionButtons}>
          {onApprove && canApproveRegistration(registration) && (
            <Button
              size="small"
              type="primary"
              loading={isActionLoading}
              onClick={() => onApprove(registration)}
            >
              Подтвердить
            </Button>
          )}
          {onReject && canRejectRegistration(registration) && (
            <Button
              size="small"
              danger
              loading={isActionLoading}
              onClick={() => onReject(registration)}
            >
              Отклонить
            </Button>
          )}
          {onAttended && canMarkAttendance(registration) && (
            <Button
              size="small"
              loading={isActionLoading}
              onClick={() => onAttended(registration)}
            >
              Отметить явку
            </Button>
          )}
          {onNoShow && canMarkAttendance(registration) && (
            <Button
              size="small"
              loading={isActionLoading}
              onClick={() => onNoShow(registration)}
            >
              Не явился
            </Button>
          )}
        </Space>
      ),
    },
  ];

  if (!isLoading && registrations.length === 0) {
    return (
      <div className={styles.emptyState}>
        <Empty description="Регистраций пока нет" />
      </div>
    );
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={registrations}
      loading={isLoading}
      pagination={false}
      locale={{ emptyText: 'Регистраций пока нет' }}
      scroll={{ x: 920 }}
    />
  );
};
