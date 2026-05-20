import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import {
  Button,
  Dropdown,
  Empty,
  Table,
  Tag,
  Typography,
  type MenuProps,
  type TableColumnsType,
} from 'antd';
import dayjs from 'dayjs';
import { type FC } from 'react';

import {
  TournamentRegistrationStatus,
  type TournamentRegistrationDto,
} from '@/api/types/tournaments.types';
import type { UserResponseBody } from '@/api/types/users.types';
import { UserAvatar } from '@/components/user-avatar';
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
  tournamentStartAt,
  maxParticipants,
  isLoading,
  isActionLoading,
  onApprove,
  onReject,
  onUserClick,
}) => {
  const isBeforeTournamentStart = dayjs(tournamentStartAt).isAfter(dayjs());

  const canApproveRegistration = (registration: TournamentRegistrationDto) => {
    const hasAvailableSlots =
      registration.approvedRegistrationsCount < maxParticipants;

    return (
      isBeforeTournamentStart &&
      hasAvailableSlots &&
      (registration.status === TournamentRegistrationStatus.Pending ||
        registration.status === TournamentRegistrationStatus.Rejected)
    );
  };

  const canRejectRegistration = (registration: TournamentRegistrationDto) => {
    return (
      isBeforeTournamentStart &&
      REJECTABLE_REGISTRATION_STATUSES.includes(registration.status)
    );
  };

  const getActionItems = (
    registration: TournamentRegistrationDto,
  ): NonNullable<MenuProps['items']> => {
    const items: NonNullable<MenuProps['items']> = [];

    if (onApprove && canApproveRegistration(registration)) {
      items.push({
        key: 'approve',
        icon: <CheckCircleOutlined className={styles.actionApproveIcon} />,
        label: <span className={styles.actionApproveLabel}>Подтвердить</span>,
        onClick: () => onApprove(registration),
      });
    }

    if (onReject && canRejectRegistration(registration)) {
      items.push({
        key: 'reject',
        icon: <CloseCircleOutlined className={styles.actionRejectIcon} />,
        label: <span className={styles.actionRejectLabel}>Отклонить</span>,
        onClick: () => onReject(registration),
      });
    }

    return items;
  };

  const columns: TableColumnsType<TournamentRegistrationDto> = [
    {
      title: 'Пользователь',
      dataIndex: 'user',
      key: 'user',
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
            <UserAvatar
              className={styles.userAvatar}
              src={user.photoUrl}
              name={user.name}
              surname={user.surname}
              size={40}
            />
            <div className={styles.userInfo}>
              <Typography.Text strong>
                {user.surname} {user.name}
              </Typography.Text>
              <Typography.Text type="secondary">{user.email}</Typography.Text>
            </div>
          </button>
        );
      },
    },
    {
      title: 'Дата заявки',
      dataIndex: 'createdAt',
      key: 'createdAt',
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
      sorter: (firstRegistration, secondRegistration) => {
        return firstRegistration.status - secondRegistration.status;
      },
      render: (status: TournamentRegistrationStatus) => (
        <Tag
          className={styles.statusTag}
          color={registrationStatusToColor(status)}
        >
          {registrationStatusToText(status)}
        </Tag>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 40,
      align: 'center',
      render: (_, registration) => {
        const actionItems = getActionItems(registration);

        if (actionItems.length === 0) {
          return <Typography.Text type="secondary">—</Typography.Text>;
        }

        return (
          <Dropdown menu={{ items: actionItems }} trigger={['click']}>
            <Button
              size="small"
              type="text"
              className={styles.actionMenuButton}
              loading={isActionLoading}
              aria-label="Открыть меню действий"
              icon={<MoreOutlined />}
            />
          </Dropdown>
        );
      },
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
    <div className={styles.tableWrapper}>
      <div className={styles.scrollArea}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={registrations}
          loading={isLoading}
          pagination={false}
          style={{ width: '100%' }}
          tableLayout="fixed"
          locale={{ emptyText: 'Регистраций пока нет' }}
        />
      </div>
    </div>
  );
};
