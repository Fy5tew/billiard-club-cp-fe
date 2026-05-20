import { EditTwoTone, ExclamationCircleFilled } from '@ant-design/icons';
import {
  Button,
  Flex,
  Form,
  Modal,
  Select,
  Spin,
  Tabs,
  Tag,
  Tooltip,
  Typography,
  notification,
  type TabsProps,
} from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import { useMemo, useState, type FC, type ReactNode } from 'react';
import {
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router';

import { useApproveTournamentRegistrationById } from '@/api/hooks/tournaments/approve-tournament-registration-by-id.mutation';
import { useCancelTournamentById } from '@/api/hooks/tournaments/cancel-tournament-by-id.mutation';
import { useCancelTournamentRegistrationById } from '@/api/hooks/tournaments/cancel-tournament-registration-by-id.mutation';
import { useCloseRegistrationById } from '@/api/hooks/tournaments/close-registration-by-id.mutation';
import { useCompleteTournamentById } from '@/api/hooks/tournaments/complete-tournament-by-id.mutation';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { useOpenRegistrationById } from '@/api/hooks/tournaments/open-registration-by-id.mutation';
import { usePublishTournamentById } from '@/api/hooks/tournaments/publish-tournament-by-id.mutation';
import { useRegisterForTournamentById } from '@/api/hooks/tournaments/register-for-tournament-by-id.mutation';
import { useRegisterUserForTournamentById } from '@/api/hooks/tournaments/register-user-for-tournament-by-id.mutation';
import { useRejectTournamentRegistrationById } from '@/api/hooks/tournaments/reject-tournament-registration-by-id.mutation';
import { useStartTournamentById } from '@/api/hooks/tournaments/start-tournament-by-id.mutation';
import { useTournamentBracket } from '@/api/hooks/tournaments/tournament-bracket.query';
import { useTournamentById } from '@/api/hooks/tournaments/tournament-by-id.query';
import { useTournamentLeaderboard } from '@/api/hooks/tournaments/tournament-leaderboard.query';
import { useTournamentRegistrations } from '@/api/hooks/tournaments/tournament-registrations.query';
import { useCurrentUser } from '@/api/hooks/users/current-user.query';
import { useUsersSimplified } from '@/api/hooks/users/users-simplified.query';
import {
  TournamentBracketStatus,
  TournamentMatchStatus,
  TournamentRegistrationStatus,
  TournamentStatus,
  type TournamentRegistrationDto,
} from '@/api/types/tournaments.types';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { TournamentBracketTab } from '@/components/tournament-bracket-tab';
import { TournamentLeaderboard } from '@/components/tournament-leaderboard';
import { TournamentParticipantsTab } from '@/components/tournament-participants-tab';
import { TournamentRegistrationTable } from '@/components/tournament-registration-table';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { formatTournamentEntryFee } from '@/utils/format-tournament-entry-fee.util';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';
import { registrationStatusToText } from '@/utils/registration-status-to-text.util';
import { tournamentStatusToColor } from '@/utils/tournament-status-to-color.util';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import styles from './tournament.styles.module.scss';

const EMPTY_TEXT = 'Не указано';

const BLOCKING_EDIT_TOURNAMENT_STATUSES: TournamentStatus[] = [
  TournamentStatus.InProgress,
  TournamentStatus.Completed,
  TournamentStatus.Cancelled,
];

const CANCEL_BLOCKING_TOURNAMENT_STATUSES: TournamentStatus[] = [
  TournamentStatus.Completed,
  TournamentStatus.Cancelled,
];

const CANCELABLE_REGISTRATION_STATUSES: TournamentRegistrationStatus[] = [
  TournamentRegistrationStatus.Pending,
  TournamentRegistrationStatus.Approved,
];

const STARTABLE_TOURNAMENT_STATUSES: TournamentStatus[] = [
  TournamentStatus.Published,
  TournamentStatus.RegistrationClosed,
];

const MANUAL_REGISTRATION_TOURNAMENT_STATUSES: TournamentStatus[] = [
  TournamentStatus.Published,
  TournamentStatus.RegistrationClosed,
];

type DetailItemProps = {
  label: string;
  value: ReactNode;
};

type SummaryMetricProps = {
  label: string;
  value: ReactNode;
};

const DetailItem: FC<DetailItemProps> = ({ label, value }) => {
  return (
    <div className={styles.detailItem}>
      <Typography.Text className={styles.detailLabel}>{label}</Typography.Text>
      <Typography.Text className={styles.detailValue}>{value}</Typography.Text>
    </div>
  );
};

const SummaryMetric: FC<SummaryMetricProps> = ({ label, value }) => {
  return (
    <div className={styles.summaryMetric}>
      <Typography.Text className={styles.summaryMetricLabel}>
        {label}
      </Typography.Text>
      <Typography.Text className={styles.summaryMetricValue}>
        {value}
      </Typography.Text>
    </div>
  );
};

const formatTournamentDate = (value: string) => {
  return dayjs(value).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm');
};

const formatBracketStatus = (status: TournamentBracketStatus): string => {
  switch (status) {
    case TournamentBracketStatus.Seeding:
      return 'Формируется';
    case TournamentBracketStatus.Active:
      return 'Активна';
    case TournamentBracketStatus.Completed:
      return 'Завершена';
    default:
      return EMPTY_TEXT;
  }
};

const getTournamentSubtitle = ({
  canManageTournamentRegistrations,
  canCreateTournamentRegistrationForUser,
  canViewTournamentBracket,
  ownRegistration,
}: {
  canManageTournamentRegistrations: boolean;
  canCreateTournamentRegistrationForUser: boolean;
  canViewTournamentBracket: boolean;
  ownRegistration?: TournamentRegistrationDto;
}) => {
  if (
    canManageTournamentRegistrations ||
    canCreateTournamentRegistrationForUser
  ) {
    return 'Заявки, участники и ход турнира';
  }

  if (ownRegistration) {
    return 'Статус вашей заявки и детали турнира';
  }

  if (canViewTournamentBracket) {
    return 'Участники, сетка и результаты турнира';
  }

  return 'Детали турнира и регистрация';
};

export const TournamentPage: FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { id = '' } = useParams();
  const [registerUserForm] = Form.useForm<{ userId: string }>();
  const [isRegisterUserModalOpen, setIsRegisterUserModalOpen] = useState(false);
  const { data: currentUser } = useCurrentUser();

  const {
    canEditTournament,
    canPublishTournament,
    canCancelTournament,
    canCreateTournamentRegistration,
    canCreateTournamentRegistrationForUser,
    canCancelOwnTournamentRegistration,
    canManageTournamentRegistrations,
    canStartTournament,
    canCompleteTournament,
    canViewTournamentParticipants,
    canManageTournamentAttendance,
    canViewTournamentBracket,
    canCreateTournamentBracket,
    canEditTournamentBracketSeeding,
    canConfirmTournamentBracketSeeding,
    canSetTournamentMatchResult,
    canViewTournamentLeaderboard,
    canOpenTournamentParticipantProfile,
  } = useCurrentUserTournamentsPermissions();

  const shouldLoadOwnRegistrations =
    canCreateTournamentRegistration || canCancelOwnTournamentRegistration;
  const shouldLoadTournamentRegistrations =
    canManageTournamentRegistrations || canCreateTournamentRegistrationForUser;
  const shouldLoadUsersSimplified =
    canCreateTournamentRegistrationForUser && isRegisterUserModalOpen;

  const { data: tournament, isPending, isError } = useTournamentById(id);
  const shouldLoadStartedTournamentData =
    tournament?.status === TournamentStatus.InProgress ||
    tournament?.status === TournamentStatus.Completed;
  const { data: bracket } = useTournamentBracket(
    id,
    canViewTournamentBracket && shouldLoadStartedTournamentData,
  );
  const leaderboardQuery = useTournamentLeaderboard(
    id,
    canViewTournamentLeaderboard &&
      tournament?.status === TournamentStatus.Completed,
  );
  const { data: users, isLoading: isUsersLoading } = useUsersSimplified(
    shouldLoadUsersSimplified,
  );
  const { data: myRegistrations } = useMyTournamentRegistrations(
    shouldLoadOwnRegistrations,
  );
  const ownRegistration = myRegistrations?.find(
    (registration) => registration.tournamentId === id,
  );

  const { data: registrations, isPending: isRegistrationsPending } =
    useTournamentRegistrations(id, shouldLoadTournamentRegistrations);

  const publishMutation = usePublishTournamentById();
  const cancelMutation = useCancelTournamentById();
  const closeRegistrationMutation = useCloseRegistrationById();
  const openRegistrationMutation = useOpenRegistrationById();
  const registerMutation = useRegisterForTournamentById();
  const registerUserMutation = useRegisterUserForTournamentById();
  const cancelRegistrationMutation = useCancelTournamentRegistrationById();
  const approveMutation = useApproveTournamentRegistrationById();
  const rejectMutation = useRejectTournamentRegistrationById();
  const startMutation = useStartTournamentById();
  const completeMutation = useCompleteTournamentById();

  const canEditCurrentTournament =
    canEditTournament &&
    dayjs().isBefore(dayjs(tournament?.startAt)) &&
    !BLOCKING_EDIT_TOURNAMENT_STATUSES.includes(
      tournament?.status ?? TournamentStatus.Draft,
    );

  const canPublishCurrentTournament =
    canPublishTournament && tournament?.status === TournamentStatus.Draft;

  const canCancelCurrentTournament =
    canCancelTournament &&
    !CANCEL_BLOCKING_TOURNAMENT_STATUSES.includes(
      tournament?.status ?? TournamentStatus.Draft,
    );

  const canCloseRegistrationCurrentTournament =
    canManageTournamentRegistrations &&
    tournament?.status === TournamentStatus.Published &&
    dayjs().isBefore(dayjs(tournament?.startAt));
  const canOpenRegistrationCurrentTournament =
    canManageTournamentRegistrations &&
    tournament?.status === TournamentStatus.RegistrationClosed &&
    dayjs().isBefore(dayjs(tournament?.startAt));

  const canRegisterForCurrentTournament =
    canCreateTournamentRegistration &&
    tournament?.status === TournamentStatus.Published &&
    (!ownRegistration ||
      ownRegistration.status === TournamentRegistrationStatus.Cancelled);

  const canRegisterUserForCurrentTournament =
    canCreateTournamentRegistrationForUser &&
    MANUAL_REGISTRATION_TOURNAMENT_STATUSES.includes(
      tournament?.status ?? TournamentStatus.Draft,
    ) &&
    dayjs().isBefore(dayjs(tournament?.startAt));

  const canCancelCurrentRegistration =
    canCancelOwnTournamentRegistration &&
    !!ownRegistration &&
    dayjs().isBefore(dayjs(tournament?.startAt)) &&
    CANCELABLE_REGISTRATION_STATUSES.includes(ownRegistration.status);

  const canStartCurrentTournament =
    canStartTournament &&
    !dayjs().isBefore(dayjs(tournament?.startAt)) &&
    STARTABLE_TOURNAMENT_STATUSES.includes(
      tournament?.status ?? TournamentStatus.Draft,
    );

  const finalMatch = bracket?.rounds?.at(-1)?.matches[0];
  const canCompleteCurrentTournament =
    canCompleteTournament &&
    tournament?.status === TournamentStatus.InProgress &&
    bracket?.status === TournamentBracketStatus.Active &&
    finalMatch?.status === TournamentMatchStatus.Completed &&
    Boolean(finalMatch.winnerUserId);

  const hasTournamentActions = Boolean(
    canPublishCurrentTournament ||
      canCancelCurrentTournament ||
      canCloseRegistrationCurrentTournament ||
      canOpenRegistrationCurrentTournament ||
      canRegisterForCurrentTournament ||
      canCancelCurrentRegistration ||
      canStartCurrentTournament ||
      canCompleteCurrentTournament,
  );

  const isActionPending =
    publishMutation.isPending ||
    cancelMutation.isPending ||
    closeRegistrationMutation.isPending ||
    openRegistrationMutation.isPending ||
    registerMutation.isPending ||
    registerUserMutation.isPending ||
    cancelRegistrationMutation.isPending ||
    approveMutation.isPending ||
    rejectMutation.isPending ||
    startMutation.isPending ||
    completeMutation.isPending;

  const userOptions = useMemo(() => {
    const registeredUserIds = new Set(
      (registrations ?? []).map((registration) => registration.userId),
    );

    return (users ?? [])
      .filter((user) => !registeredUserIds.has(user.id))
      .map(({ id, name, surname, email }) => ({
        id,
        label: `${surname} ${name} (${email})`,
      }));
  }, [registrations, users]);

  if (isPending) {
    return (
      <div className={styles.page}>
        <div className={styles.panel}>
          <Flex vertical gap="middle" className={styles.content}>
            <div className={styles.scrollArea}>
              <DetailPanelSkeleton sectionCount={4} />
            </div>
          </Flex>
        </div>
      </div>
    );
  }

  if (isError || !tournament) {
    return <Navigate to={AppRoute.NOT_FOUND} />;
  }

  const handleError = (
    error: unknown,
    title = 'Не удалось выполнить действие',
  ) => {
    const axiosError = error as AxiosError<{ message?: string }>;

    notification.error({
      message: title,
      description:
        axiosError.response?.data?.message ?? 'Попробуйте ещё раз позже',
    });
  };

  const confirmAction = (
    title: string,
    okText: string,
    onOk: () => Promise<void>,
  ) => {
    Modal.confirm({
      title,
      icon: <ExclamationCircleFilled />,
      okText,
      okType: 'danger',
      cancelText: 'Отмена',
      onOk,
    });
  };

  const runRegistrationAction = async (
    registration: TournamentRegistrationDto,
    action: 'approve' | 'reject',
  ) => {
    try {
      if (action === 'approve') {
        await approveMutation.mutateAsync({
          id: registration.id,
          tournamentId: id,
        });
        notification.success({ message: 'Регистрация подтверждена' });
        return;
      }

      if (action === 'reject') {
        await rejectMutation.mutateAsync({
          id: registration.id,
          tournamentId: id,
        });
        notification.success({ message: 'Регистрация отклонена' });
      }
    } catch (error) {
      handleError(error);
    }
  };

  const handleRegisterUser = async () => {
    try {
      const { userId } = await registerUserForm.validateFields();

      await registerUserMutation.mutateAsync({
        tournamentId: tournament.id,
        userId,
      });

      notification.success({ message: 'Пользователь записан на турнир' });
      registerUserForm.resetFields();
      setIsRegisterUserModalOpen(false);
    } catch (error) {
      if (typeof error === 'object' && error && 'errorFields' in error) {
        return;
      }

      handleError(error, 'Не удалось записать пользователя');
    }
  };

  const publishedAtText = tournament.publishedAt
    ? formatTournamentDate(tournament.publishedAt)
    : 'Нет';
  const approvedRegistrationsCount = tournament.approvedRegistrationsCount ?? 0;
  const pendingRegistrationsCount = tournament.pendingRegistrationsCount ?? 0;
  const isTournamentStarted =
    tournament.status === TournamentStatus.InProgress ||
    tournament.status === TournamentStatus.Completed;
  const isTournamentCompleted =
    tournament.status === TournamentStatus.Completed;
  const actionButtons = (
    <>
      {canPublishCurrentTournament && (
        <Button
          type="primary"
          onClick={async () => {
            try {
              await publishMutation.mutateAsync(tournament.id);
              notification.success({ message: 'Турнир опубликован' });
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Опубликовать
        </Button>
      )}
      {canCancelCurrentTournament && (
        <Button
          danger
          onClick={() =>
            confirmAction('Отменить турнир?', 'Отменить турнир', async () => {
              try {
                await cancelMutation.mutateAsync(tournament.id);
                notification.success({ message: 'Турнир отменён' });
              } catch (error) {
                handleError(error);
              }
            })
          }
        >
          Отменить турнир
        </Button>
      )}
      {canCloseRegistrationCurrentTournament && (
        <Button
          onClick={async () => {
            try {
              await closeRegistrationMutation.mutateAsync(tournament.id);
              notification.success({
                message: 'Регистрация на турнир закрыта',
              });
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Закрыть регистрацию
        </Button>
      )}
      {canOpenRegistrationCurrentTournament && (
        <Button
          onClick={async () => {
            try {
              await openRegistrationMutation.mutateAsync(tournament.id);
              notification.success({
                message: 'Регистрация на турнир открыта',
              });
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Открыть регистрацию
        </Button>
      )}
      {canRegisterForCurrentTournament && (
        <Button
          type="primary"
          onClick={async () => {
            try {
              await registerMutation.mutateAsync(tournament.id);
              notification.success({
                message: 'Заявка на турнир отправлена',
              });
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Подать заявку
        </Button>
      )}
      {canCancelCurrentRegistration && ownRegistration && (
        <Button
          danger
          onClick={() =>
            confirmAction(
              'Отменить вашу регистрацию?',
              'Отменить регистрацию',
              async () => {
                try {
                  await cancelRegistrationMutation.mutateAsync({
                    id: ownRegistration.id,
                    tournamentId: id,
                  });
                  notification.success({ message: 'Регистрация отменена' });
                } catch (error) {
                  handleError(error);
                }
              },
            )
          }
        >
          Отменить регистрацию
        </Button>
      )}
      {canStartCurrentTournament && (
        <Button
          onClick={async () => {
            try {
              await startMutation.mutateAsync(tournament.id);
              notification.success({ message: 'Турнир запущен' });
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Запустить
        </Button>
      )}
      {canCompleteCurrentTournament && (
        <Button
          onClick={async () => {
            try {
              await completeMutation.mutateAsync(tournament.id);
              notification.success({ message: 'Турнир завершён' });
              if (canViewTournamentLeaderboard) {
                const nextParams = Object.fromEntries(searchParams.entries());

                nextParams.tab = 'leaderboard';
                setSearchParams(nextParams, { replace: true });
              }
            } catch (error) {
              handleError(error);
            }
          }}
        >
          Завершить
        </Button>
      )}
    </>
  );

  const overviewContent = (
    <div className={styles.overviewContent}>
      <div className={styles.overviewSummaryGrid}>
        <SummaryMetric
          label="Взнос"
          value={formatTournamentEntryFee(tournament.entryFee)}
        />
        <SummaryMetric
          label="Начало"
          value={formatTournamentDate(tournament.startAt)}
        />
        <SummaryMetric
          label="Регистрация до"
          value={formatTournamentDate(tournament.registrationDeadline)}
        />
        <SummaryMetric
          label="Подтверждено"
          value={`${approvedRegistrationsCount} / ${tournament.maxParticipants}`}
        />
      </div>

      <div className={styles.overviewHighlights}>
        <div className={styles.infoCard}>
          <Typography.Title level={4} className={styles.cardTitle}>
            Детали турнира
          </Typography.Title>
          <div className={styles.detailsList}>
            <DetailItem
              label="Окончание"
              value={formatTournamentDate(tournament.endAt)}
            />
            <DetailItem label="Опубликован" value={publishedAtText} />
            <DetailItem
              label="Формат"
              value={tournament.format || EMPTY_TEXT}
            />
            <DetailItem
              label="Состояние сетки"
              value={
                bracket?.status
                  ? formatBracketStatus(bracket.status)
                  : isTournamentStarted
                    ? 'Пока не сформирована'
                    : 'Будет доступна после старта'
              }
            />
          </div>
        </div>

        <div className={styles.infoCard}>
          <Typography.Title level={4} className={styles.cardTitle}>
            Регистрация
          </Typography.Title>
          <div className={styles.detailsList}>
            <DetailItem
              label="Лимит участников"
              value={tournament.maxParticipants}
            />
            <DetailItem
              label="На рассмотрении"
              value={pendingRegistrationsCount}
            />
            {ownRegistration && (
              <DetailItem
                label="Мой статус"
                value={registrationStatusToText(ownRegistration.status)}
              />
            )}
          </div>
        </div>
      </div>

      <div className={styles.infoCard}>
        <Typography.Title level={4} className={styles.cardTitle}>
          Описание
        </Typography.Title>
        <Typography.Paragraph className={styles.paragraph}>
          {tournament.description || EMPTY_TEXT}
        </Typography.Paragraph>
      </div>

      <div className={styles.contentGrid}>
        <div className={styles.infoCard}>
          <Typography.Title level={4} className={styles.cardTitle}>
            Правила
          </Typography.Title>
          <Typography.Paragraph className={styles.paragraph}>
            {tournament.rules || EMPTY_TEXT}
          </Typography.Paragraph>
        </div>

        <div className={styles.infoCard}>
          <Typography.Title level={4} className={styles.cardTitle}>
            Призы
          </Typography.Title>
          <Typography.Paragraph className={styles.paragraph}>
            {tournament.prizeDescription || EMPTY_TEXT}
          </Typography.Paragraph>
        </div>
      </div>
    </div>
  );

  const participantsContent = (
    <TournamentParticipantsTab
      tournamentId={tournament.id}
      tournamentStatus={tournament.status}
      bracket={bracket}
      canManageAttendance={canManageTournamentAttendance}
      canOpenProfile={canOpenTournamentParticipantProfile}
      currentUserId={currentUser?.id}
      onUserClick={(user) => {
        if (user.id) {
          void navigate(AppRoute.USER.replace(':id', user.id));
        }
      }}
    />
  );

  const applicationsContent = (
    <div className={styles.registrationSection}>
      {canRegisterUserForCurrentTournament && (
        <div className={styles.registrationToolbar}>
          <Button
            type="primary"
            onClick={() => setIsRegisterUserModalOpen(true)}
          >
            Записать пользователя
          </Button>
        </div>
      )}
      <TournamentRegistrationTable
        registrations={registrations ?? []}
        tournamentStartAt={tournament.startAt}
        maxParticipants={tournament.maxParticipants}
        isLoading={isRegistrationsPending}
        isActionLoading={isActionPending}
        onApprove={(registration) =>
          void runRegistrationAction(registration, 'approve')
        }
        onReject={(registration) =>
          void runRegistrationAction(registration, 'reject')
        }
        onUserClick={(user) => {
          if (user.id) {
            void navigate(AppRoute.USER.replace(':id', user.id));
          }
        }}
      />
    </div>
  );

  const renderTabPane = (content: ReactNode) => (
    <div className={styles.tabPane}>
      <div className={styles.tabSurface}>{content}</div>
    </div>
  );

  const tabItems: TabsProps['items'] = [
    {
      key: 'overview',
      label: 'Обзор',
      children: renderTabPane(overviewContent),
    },
    ...(canManageTournamentRegistrations
      ? [
          {
            key: 'registrations',
            label: 'Заявки',
            children: renderTabPane(applicationsContent),
          },
        ]
      : []),
    ...(canViewTournamentParticipants && isTournamentStarted
      ? [
          {
            key: 'participants',
            label: 'Участники',
            children: renderTabPane(participantsContent),
          },
        ]
      : []),
    ...(canViewTournamentBracket && isTournamentStarted
      ? [
          {
            key: 'bracket',
            label: 'Турнирная сетка',
            children: renderTabPane(
              <TournamentBracketTab
                tournament={tournament}
                canCreateBracket={canCreateTournamentBracket}
                canEditSeeding={canEditTournamentBracketSeeding}
                canConfirmSeeding={canConfirmTournamentBracketSeeding}
                canOpenProfile={canOpenTournamentParticipantProfile}
                canSetMatchResult={canSetTournamentMatchResult}
                currentUserId={currentUser?.id}
                onUserClick={(user) => {
                  if (user.id) {
                    void navigate(AppRoute.USER.replace(':id', user.id));
                  }
                }}
              />,
            ),
          },
        ]
      : []),
    ...(canViewTournamentLeaderboard && isTournamentCompleted
      ? [
          {
            key: 'leaderboard',
            label: 'Таблица лидеров',
            children: renderTabPane(
              <TournamentLeaderboard
                items={leaderboardQuery.data ?? []}
                isLoading={leaderboardQuery.isFetching}
                currentUserId={currentUser?.id}
                bracketSize={bracket?.size}
                canOpenProfile={canOpenTournamentParticipantProfile}
                onUserClick={(user) => {
                  if (user.id) {
                    void navigate(AppRoute.USER.replace(':id', user.id));
                  }
                }}
              />,
            ),
          },
        ]
      : []),
  ];

  const currentTab = searchParams.get('tab');
  const activeTab =
    tabItems.some((item) => item.key === currentTab) && currentTab
      ? currentTab
      : 'overview';

  const handleTabChange = (key: string) => {
    const nextParams = Object.fromEntries(searchParams.entries());

    nextParams.tab = key;
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <Spin
      spinning={isActionPending}
      size="large"
      wrapperClassName={styles.page}
    >
      <div className={styles.panel}>
        <Flex vertical gap="large" className={styles.content}>
          <div className={styles.heroMain}>
            <div className={styles.heroHeaderRow}>
              <PageHeader
                eyebrow="События"
                title={tournament.title}
                subtitle={getTournamentSubtitle({
                  canManageTournamentRegistrations,
                  canCreateTournamentRegistrationForUser,
                  canViewTournamentBracket,
                  ownRegistration,
                })}
                actions={
                  <div className={styles.heroHeaderAside}>
                    {canEditCurrentTournament && (
                      <Tooltip title="Редактировать турнир">
                        <Button
                          size="large"
                          type="text"
                          className={styles.editButton}
                          onClick={() =>
                            navigate(
                              AppRoute.EDIT_TOURNAMENT.replace(
                                ':id',
                                tournament.id,
                              ),
                            )
                          }
                        >
                          <EditTwoTone />
                        </Button>
                      </Tooltip>
                    )}

                    <Tag
                      className={styles.heroTag}
                      color={tournamentStatusToColor(tournament.status)}
                    >
                      {tournamentStatusToText(tournament.status)}
                    </Tag>

                    {ownRegistration && (
                      <Tag
                        className={styles.heroTag}
                        color={registrationStatusToColor(
                          ownRegistration.status,
                        )}
                      >
                        Моя заявка:{' '}
                        {registrationStatusToText(ownRegistration.status)}
                      </Tag>
                    )}
                  </div>
                }
              />
            </div>
          </div>

          <Tabs
            className={styles.tabs}
            items={tabItems}
            activeKey={activeTab}
            destroyInactiveTabPane
            tabBarExtraContent={
              hasTournamentActions ? (
                <div className={styles.tabsActions}>{actionButtons}</div>
              ) : null
            }
            onChange={handleTabChange}
          />
        </Flex>
      </div>

      <Modal
        title="Записать пользователя на турнир"
        open={isRegisterUserModalOpen}
        okText="Записать"
        cancelText="Отмена"
        confirmLoading={registerUserMutation.isPending}
        destroyOnHidden
        onOk={handleRegisterUser}
        onCancel={() => {
          registerUserForm.resetFields();
          setIsRegisterUserModalOpen(false);
        }}
      >
        <Form form={registerUserForm} layout="vertical">
          <Form.Item
            name="userId"
            label="Пользователь"
            rules={[{ required: true, message: 'Выберите пользователя' }]}
          >
            <Select
              options={userOptions}
              disabled={isUsersLoading}
              fieldNames={{ label: 'label', value: 'id' }}
              loading={isUsersLoading}
              showSearch={{
                filterOption: (input, option) => {
                  const label = option?.label?.toLowerCase() ?? '';
                  const searchTerms = input.toLowerCase().trim().split(/\s+/);

                  return searchTerms.every((term) => label.includes(term));
                },
              }}
              notFoundContent="Пользователь не найден"
            />
          </Form.Item>
        </Form>
      </Modal>
    </Spin>
  );
};
