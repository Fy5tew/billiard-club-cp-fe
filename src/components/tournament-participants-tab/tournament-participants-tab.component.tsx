import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  MoreOutlined,
  UndoOutlined,
} from '@ant-design/icons';
import {
  Alert,
  Button,
  Dropdown,
  Empty,
  Table,
  Tag,
  Tooltip,
  Typography,
  notification,
  type MenuProps,
  type TableColumnsType,
} from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import { useMemo, type FC } from 'react';

import { useTournamentParticipants } from '@/api/hooks/tournaments/tournament-participants.query';
import { useUpdateTournamentParticipantAttendance } from '@/api/hooks/tournaments/update-tournament-participant-attendance.mutation';
import {
  TournamentBracketStatus,
  TournamentRegistrationStatus,
  TournamentStatus,
  type TournamentParticipantDto,
  type UpdateTournamentParticipantAttendanceRequestBody,
} from '@/api/types/tournaments.types';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';

import styles from './tournament-participants-tab.styles.module.scss';
import type {
  AttendanceStatusAction,
  TournamentParticipantsTabProps,
} from './tournament-participants-tab.types';

const attendanceStatusToText = (status: TournamentRegistrationStatus) => {
  switch (status) {
    case TournamentRegistrationStatus.Approved:
      return 'Ожидает отметки';
    case TournamentRegistrationStatus.Attended:
      return 'Явился';
    case TournamentRegistrationStatus.NoShow:
      return 'Не явился';
    default:
      return 'Неизвестно';
  }
};

const getAttendanceActions = (
  status: TournamentRegistrationStatus,
): AttendanceStatusAction[] => {
  switch (status) {
    case TournamentRegistrationStatus.Approved:
      return [
        {
          label: 'Отметить явку',
          status: TournamentRegistrationStatus.Attended,
        },
        {
          label: 'Отметить неявку',
          status: TournamentRegistrationStatus.NoShow,
        },
      ];
    case TournamentRegistrationStatus.Attended:
      return [
        {
          label: 'Сбросить отметку',
          status: TournamentRegistrationStatus.Approved,
        },
        {
          label: 'Отметить неявку',
          status: TournamentRegistrationStatus.NoShow,
        },
      ];
    case TournamentRegistrationStatus.NoShow:
      return [
        {
          label: 'Сбросить отметку',
          status: TournamentRegistrationStatus.Approved,
        },
        {
          label: 'Отметить явку',
          status: TournamentRegistrationStatus.Attended,
        },
      ];
    default:
      return [];
  }
};

const getActionVisual = (status: TournamentRegistrationStatus) => {
  switch (status) {
    case TournamentRegistrationStatus.Attended:
      return {
        icon: <CheckCircleOutlined className={styles.actionAttendIcon} />,
        labelClassName: styles.actionAttendLabel,
      };
    case TournamentRegistrationStatus.NoShow:
      return {
        icon: <CloseCircleOutlined className={styles.actionNoShowIcon} />,
        labelClassName: styles.actionNoShowLabel,
      };
    default:
      return {
        icon: <UndoOutlined className={styles.actionResetIcon} />,
        labelClassName: styles.actionResetLabel,
      };
  }
};

export const TournamentParticipantsTab: FC<TournamentParticipantsTabProps> = ({
  tournamentId,
  tournamentStatus,
  bracket,
  canManageAttendance,
  canOpenProfile,
  currentUserId,
  onUserClick,
}) => {
  const participantsQuery = useTournamentParticipants(tournamentId);
  const updateAttendanceMutation = useUpdateTournamentParticipantAttendance();
  const participants = useMemo(
    () => participantsQuery.data ?? [],
    [participantsQuery.data],
  );
  const isBracketFixed =
    bracket?.status === TournamentBracketStatus.Active ||
    bracket?.status === TournamentBracketStatus.Completed;
  const canChangeAttendance =
    canManageAttendance &&
    tournamentStatus === TournamentStatus.InProgress &&
    !isBracketFixed;

  const summary = useMemo(() => {
    return participants.reduce(
      (acc, participant) => {
        acc.total += 1;

        if (participant.status === TournamentRegistrationStatus.Attended) {
          acc.attended += 1;
        }

        if (participant.status === TournamentRegistrationStatus.NoShow) {
          acc.noShow += 1;
        }

        if (participant.status === TournamentRegistrationStatus.Approved) {
          acc.pending += 1;
        }

        return acc;
      },
      { total: 0, attended: 0, noShow: 0, pending: 0 },
    );
  }, [participants]);

  const handleError = (error: unknown) => {
    const axiosError = error as AxiosError<{ message?: string }>;

    notification.error({
      message: 'Не удалось обновить явку',
      description:
        axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
    });
  };

  const handleAttendanceUpdate = async (
    participant: TournamentParticipantDto,
    status: UpdateTournamentParticipantAttendanceRequestBody['status'],
  ) => {
    try {
      await updateAttendanceMutation.mutateAsync({
        tournamentId,
        registrationId: participant.registrationId,
        status,
      });
      notification.success({ message: 'Статус явки обновлён' });
    } catch (error) {
      handleError(error);
    }
  };

  const columns: TableColumnsType<TournamentParticipantDto> = [
    {
      title: 'Участник',
      dataIndex: 'user',
      key: 'user',
      width: 360,
      render: (_, participant) => {
        const user = participant.user;

        if (!user) {
          return <Typography.Text type="secondary">Не найден</Typography.Text>;
        }

        const name = `${user.surname} ${user.name}`;
        const isCurrentUser = Boolean(
          currentUserId && participant.userId === currentUserId,
        );
        const content = !canOpenProfile ? (
          <Typography.Text>{name}</Typography.Text>
        ) : (
          <button
            className={styles.userCell}
            type="button"
            onClick={() => onUserClick?.(user)}
          >
            <Typography.Text strong>{name}</Typography.Text>
            {user.email && (
              <Typography.Text type="secondary">{user.email}</Typography.Text>
            )}
          </button>
        );

        return isCurrentUser ? (
          <Tooltip title="Это вы">{content}</Tooltip>
        ) : (
          content
        );
      },
    },
    {
      title: 'Статус явки',
      dataIndex: 'status',
      key: 'status',
      width: 180,
      render: (status: TournamentRegistrationStatus) => (
        <Tag color={registrationStatusToColor(status)}>
          {attendanceStatusToText(status)}
        </Tag>
      ),
    },
    {
      title: 'Дата регистрации',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 190,
      render: (createdAt: string) =>
        dayjs(createdAt).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm'),
    },
  ];

  if (canChangeAttendance) {
    columns.push({
      title: '',
      key: 'actions',
      width: 44,
      align: 'center',
      render: (_, participant) => {
        const actionItems: NonNullable<MenuProps['items']> =
          getAttendanceActions(participant.status).map((action) => {
            const visual = getActionVisual(action.status);

            return {
              key: action.label,
              icon: visual.icon,
              label: (
                <span className={visual.labelClassName}>{action.label}</span>
              ),
              onClick: () =>
                void handleAttendanceUpdate(participant, action.status),
            };
          });

        if (actionItems.length === 0) {
          return <Typography.Text type="secondary">—</Typography.Text>;
        }

        return (
          <Dropdown menu={{ items: actionItems }} trigger={['click']}>
            <Button
              size="small"
              type="text"
              className={styles.actionMenuButton}
              loading={updateAttendanceMutation.isPending}
              aria-label="Открыть меню действий"
              icon={<MoreOutlined />}
            />
          </Dropdown>
        );
      },
    });
  }

  if (!participantsQuery.isFetching && participants.length === 0) {
    return <Empty description="Подтверждённых участников пока нет." />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.panel}>
        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <Typography.Text type="secondary">
              Всего подтверждено
            </Typography.Text>
            <Typography.Title level={4}>{summary.total}</Typography.Title>
          </div>
          <div className={styles.summaryItem}>
            <Typography.Text type="secondary">Явились</Typography.Text>
            <Typography.Title level={4}>{summary.attended}</Typography.Title>
          </div>
          <div className={styles.summaryItem}>
            <Typography.Text type="secondary">Не явились</Typography.Text>
            <Typography.Title level={4}>{summary.noShow}</Typography.Title>
          </div>
          <div className={styles.summaryItem}>
            <Typography.Text type="secondary">Ожидают отметки</Typography.Text>
            <Typography.Title level={4}>{summary.pending}</Typography.Title>
          </div>
        </div>

        {canChangeAttendance && summary.pending > 0 && (
          <Alert
            type="warning"
            showIcon
            message="Перед созданием турнирной сетки отметьте явку всех участников."
          />
        )}

        <div className={styles.tableWrapper}>
          <div className={styles.scrollArea}>
            <Table
              rowKey="registrationId"
              loading={participantsQuery.isFetching}
              dataSource={participants}
              pagination={false}
              rowClassName={(participant) =>
                currentUserId && participant.userId === currentUserId
                  ? styles.currentUserRow
                  : ''
              }
              columns={columns}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
