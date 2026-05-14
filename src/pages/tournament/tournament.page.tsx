import { EditTwoTone, ExclamationCircleFilled } from '@ant-design/icons';
import {
  Button,
  Card,
  Flex,
  Form,
  Modal,
  Select,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
  notification,
} from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import { useMemo, useState, type FC, type ReactNode } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';

import { useApproveTournamentRegistrationById } from '@/api/hooks/tournaments/approve-tournament-registration-by-id.mutation';
import { useCancelTournamentById } from '@/api/hooks/tournaments/cancel-tournament-by-id.mutation';
import { useCancelTournamentRegistrationById } from '@/api/hooks/tournaments/cancel-tournament-registration-by-id.mutation';
import { useCloseRegistrationById } from '@/api/hooks/tournaments/close-registration-by-id.mutation';
import { useCompleteTournamentById } from '@/api/hooks/tournaments/complete-tournament-by-id.mutation';
import { useMarkRegistrationAttendedById } from '@/api/hooks/tournaments/mark-registration-attended-by-id.mutation';
import { useMarkRegistrationNoShowById } from '@/api/hooks/tournaments/mark-registration-no-show-by-id.mutation';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { useOpenRegistrationById } from '@/api/hooks/tournaments/open-registration-by-id.mutation';
import { usePublishTournamentById } from '@/api/hooks/tournaments/publish-tournament-by-id.mutation';
import { useRegisterForTournamentById } from '@/api/hooks/tournaments/register-for-tournament-by-id.mutation';
import { useRegisterUserForTournamentById } from '@/api/hooks/tournaments/register-user-for-tournament-by-id.mutation';
import { useRejectTournamentRegistrationById } from '@/api/hooks/tournaments/reject-tournament-registration-by-id.mutation';
import { useStartTournamentById } from '@/api/hooks/tournaments/start-tournament-by-id.mutation';
import { useTournamentById } from '@/api/hooks/tournaments/tournament-by-id.query';
import { useTournamentRegistrations } from '@/api/hooks/tournaments/tournament-registrations.query';
import { useUsersSimplified } from '@/api/hooks/users/users-simplified.query';
import {
  TournamentRegistrationStatus,
  TournamentStatus,
  type TournamentRegistrationDto,
} from '@/api/types/tournaments.types';
import { DetailPanelSkeleton } from '@/components/content-skeletons';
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

type DetailItemProps = {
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

const formatTournamentDate = (value: string) => {
  return dayjs(value).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm');
};

export const TournamentPage: FC = () => {
  const navigate = useNavigate();
  const { id = '' } = useParams();
  const [registerUserForm] = Form.useForm<{ userId: string }>();
  const [isRegisterUserModalOpen, setIsRegisterUserModalOpen] = useState(false);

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
  } = useCurrentUserTournamentsPermissions();

  const shouldLoadOwnRegistrations =
    canCreateTournamentRegistration || canCancelOwnTournamentRegistration;
  const shouldLoadTournamentRegistrations =
    canManageTournamentRegistrations || canCreateTournamentRegistrationForUser;
  const shouldLoadUsersSimplified =
    canCreateTournamentRegistrationForUser && isRegisterUserModalOpen;

  const { data: tournament, isPending, isError } = useTournamentById(id);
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
  const attendedMutation = useMarkRegistrationAttendedById();
  const noShowMutation = useMarkRegistrationNoShowById();
  const startMutation = useStartTournamentById();
  const completeMutation = useCompleteTournamentById();

  const canEditCurrentTournament =
    canEditTournament &&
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
    tournament?.status === TournamentStatus.Published;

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

  const canCompleteCurrentTournament =
    canCompleteTournament && tournament?.status === TournamentStatus.InProgress;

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
    attendedMutation.isPending ||
    noShowMutation.isPending ||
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
          <Flex vertical gap="large" className={styles.content}>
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
    action: 'approve' | 'reject' | 'attended' | 'no-show',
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
        return;
      }

      if (action === 'attended') {
        await attendedMutation.mutateAsync({
          id: registration.id,
          tournamentId: id,
        });
        notification.success({
          message: 'Участник отмечен как присутствовавший',
        });
        return;
      }

      await noShowMutation.mutateAsync({
        id: registration.id,
        tournamentId: id,
      });
      notification.success({ message: 'Участник отмечен как не явившийся' });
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
  const canReRegisterAfterCancel =
    ownRegistration?.status === TournamentRegistrationStatus.Cancelled;

  return (
    <Spin
      spinning={isActionPending}
      size="large"
      wrapperClassName={styles.page}
    >
      <div className={styles.panel}>
        <Flex vertical gap="large" className={styles.content}>
          <div className={styles.header}>
            <Flex
              justify="space-between"
              align="start"
              gap="large"
              wrap={false}
            >
              <div className={styles.headerMain}>
                <Typography.Title level={2} className={styles.title}>
                  {tournament.title}
                </Typography.Title>
              </div>
              <div className={styles.headerAside}>
                {canEditCurrentTournament && (
                  <Tooltip title="Редактировать турнир">
                    <Button
                      size="large"
                      type="text"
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
                <Tag color={tournamentStatusToColor(tournament.status)}>
                  {tournamentStatusToText(tournament.status)}
                </Tag>
              </div>
            </Flex>
          </div>

          {hasTournamentActions && (
            <div className={styles.actions}>
              <div className={styles.actionsGroup}>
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
                      confirmAction(
                        'Отменить турнир?',
                        'Отменить турнир',
                        async () => {
                          try {
                            await cancelMutation.mutateAsync(tournament.id);
                            notification.success({ message: 'Турнир отменён' });
                          } catch (error) {
                            handleError(error);
                          }
                        },
                      )
                    }
                  >
                    Отменить
                  </Button>
                )}
                {canCloseRegistrationCurrentTournament && (
                  <Button
                    onClick={async () => {
                      try {
                        await closeRegistrationMutation.mutateAsync(
                          tournament.id,
                        );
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
                        await openRegistrationMutation.mutateAsync(
                          tournament.id,
                        );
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
                    {canReRegisterAfterCancel
                      ? 'Подать заявку снова'
                      : 'Подать заявку'}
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
                            notification.success({
                              message: 'Регистрация отменена',
                            });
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
                      } catch (error) {
                        handleError(error);
                      }
                    }}
                  >
                    Завершить
                  </Button>
                )}
              </div>
              {canRegisterUserForCurrentTournament && (
                <div className={styles.actionsAside}>
                  <Button
                    type="primary"
                    onClick={() => setIsRegisterUserModalOpen(true)}
                  >
                    Записать пользователя
                  </Button>
                </div>
              )}
            </div>
          )}

          <div className={styles.scrollArea}>
            {ownRegistration && (
              <Card size="small" className={styles.summaryCard}>
                <Space wrap>
                  <Typography.Text strong>Мой статус:</Typography.Text>
                  <Tag
                    color={registrationStatusToColor(ownRegistration.status)}
                  >
                    {registrationStatusToText(ownRegistration.status)}
                  </Tag>
                </Space>
              </Card>
            )}

            <div className={styles.overviewGrid}>
              <Card size="small" className={styles.infoCard}>
                <Typography.Title level={4} className={styles.cardTitle}>
                  Даты
                </Typography.Title>
                <div className={styles.detailsList}>
                  <DetailItem
                    label="Начало"
                    value={formatTournamentDate(tournament.startAt)}
                  />
                  <DetailItem
                    label="Окончание"
                    value={formatTournamentDate(tournament.endAt)}
                  />
                  <DetailItem
                    label="Дедлайн регистрации"
                    value={formatTournamentDate(
                      tournament.registrationDeadline,
                    )}
                  />
                  <DetailItem label="Опубликован" value={publishedAtText} />
                </div>
              </Card>

              <Card size="small" className={styles.infoCard}>
                <Typography.Title level={4} className={styles.cardTitle}>
                  Параметры
                </Typography.Title>
                <div className={styles.detailsList}>
                  <DetailItem
                    label="Заявок подтверждено"
                    value={`${approvedRegistrationsCount} / ${tournament.maxParticipants}`}
                  />
                  <DetailItem
                    label="Заявок на рассмотрении"
                    value={pendingRegistrationsCount}
                  />
                  <DetailItem
                    label="Взнос"
                    value={formatTournamentEntryFee(tournament.entryFee)}
                  />
                  <DetailItem
                    label="Формат"
                    value={tournament.format || EMPTY_TEXT}
                  />
                </div>
              </Card>
            </div>

            <div className={styles.descriptionGrid}>
              <Card size="small" className={styles.infoCard}>
                <Typography.Title level={4} className={styles.cardTitle}>
                  Описание
                </Typography.Title>
                <Typography.Paragraph className={styles.paragraph}>
                  {tournament.description || EMPTY_TEXT}
                </Typography.Paragraph>
              </Card>

              <Card size="small" className={styles.infoCard}>
                <Typography.Title level={4} className={styles.cardTitle}>
                  Правила
                </Typography.Title>
                <Typography.Paragraph className={styles.paragraph}>
                  {tournament.rules || EMPTY_TEXT}
                </Typography.Paragraph>
              </Card>

              <Card size="small" className={styles.infoCard}>
                <Typography.Title level={4} className={styles.cardTitle}>
                  Призы
                </Typography.Title>
                <Typography.Paragraph className={styles.paragraph}>
                  {tournament.prizeDescription || EMPTY_TEXT}
                </Typography.Paragraph>
              </Card>
            </div>

            {canManageTournamentRegistrations && (
              <div className={styles.registrationSection}>
                <Typography.Title level={3} className={styles.sectionTitle}>
                  Регистрации
                </Typography.Title>
                <TournamentRegistrationTable
                  registrations={registrations ?? []}
                  tournamentStatus={tournament.status}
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
                  onAttended={(registration) =>
                    void runRegistrationAction(registration, 'attended')
                  }
                  onNoShow={(registration) =>
                    void runRegistrationAction(registration, 'no-show')
                  }
                  onUserClick={(user) =>
                    navigate(AppRoute.USER.replace(':id', user.id))
                  }
                />
              </div>
            )}
          </div>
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
