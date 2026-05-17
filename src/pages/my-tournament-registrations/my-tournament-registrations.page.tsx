import { ExclamationCircleFilled } from '@ant-design/icons';
import {
  Button,
  Card,
  Empty,
  Flex,
  List,
  Modal,
  Space,
  Tag,
  Typography,
  notification,
} from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import { useMemo, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useCancelTournamentRegistrationById } from '@/api/hooks/tournaments/cancel-tournament-registration-by-id.mutation';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import {
  TournamentRegistrationStatus,
  TournamentStatus,
} from '@/api/types/tournaments.types';
import { RowsSkeleton } from '@/components/content-skeletons';
import { AppRoute } from '@/constants/app-route.constants';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';
import { registrationStatusToText } from '@/utils/registration-status-to-text.util';
import { tournamentStatusToColor } from '@/utils/tournament-status-to-color.util';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import styles from './my-tournament-registrations.styles.module.scss';

const CANCELABLE_REGISTRATION_STATUSES: TournamentRegistrationStatus[] = [
  TournamentRegistrationStatus.Pending,
  TournamentRegistrationStatus.Approved,
];

const formatTournamentDate = (value?: string) => {
  if (!value) {
    return 'Не указано';
  }

  return dayjs(value).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm');
};

export const MyTournamentRegistrationsPage: FC = () => {
  const navigate = useNavigate();
  const registrationsQuery = useMyTournamentRegistrations();
  const cancelRegistrationMutation = useCancelTournamentRegistrationById();
  const isLoading = registrationsQuery.isFetching;
  const isError = registrationsQuery.isError && !registrationsQuery.data;

  const registrationItems = useMemo(() => {
    const registrations = registrationsQuery.data ?? [];

    return registrations.map((registration) => ({
      registration,
      tournament: registration.tournament ?? null,
    }));
  }, [registrationsQuery.data]);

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

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex vertical gap="middle" className={styles.content}>
        <Typography.Title level={2} className={styles.title}>
          История турниров
        </Typography.Title>

        <div className={styles.scrollArea}>
          {isLoading ? (
            <div className={styles.loadingState}>
              <RowsSkeleton rowCount={5} />
            </div>
          ) : !registrationItems.length ? (
            <div className={styles.emptyState}>
              <Empty description="У вас пока нет регистраций на турниры" />
            </div>
          ) : (
            <List
              className={styles.list}
              dataSource={registrationItems}
              renderItem={({ registration, tournament }) => {
                const canCancelBeforeStart =
                  tournament?.status !== TournamentStatus.InProgress &&
                  tournament?.status !== TournamentStatus.Completed &&
                  tournament?.status !== TournamentStatus.Cancelled &&
                  dayjs().isBefore(dayjs(tournament?.startAt));
                const canCancel =
                  canCancelBeforeStart &&
                  CANCELABLE_REGISTRATION_STATUSES.includes(
                    registration.status,
                  );
                const approvedRegistrationsCount =
                  tournament?.approvedRegistrationsCount ?? 0;

                return (
                  <List.Item className={styles.listItem}>
                    <Card size="small" className={styles.registrationCard}>
                      <Flex
                        justify="space-between"
                        align="start"
                        gap="middle"
                        wrap
                      >
                        <div className={styles.mainInfo}>
                          <Typography.Title
                            level={4}
                            className={styles.cardTitle}
                          >
                            {tournament?.title ?? 'Турнир недоступен'}
                          </Typography.Title>

                          <Space wrap size={[8, 8]}>
                            {tournament && (
                              <Tag
                                color={tournamentStatusToColor(
                                  tournament.status,
                                )}
                              >
                                {tournamentStatusToText(tournament.status)}
                              </Tag>
                            )}
                            <Tag
                              color={registrationStatusToColor(
                                registration.status,
                              )}
                            >
                              {registrationStatusToText(registration.status)}
                            </Tag>
                          </Space>
                        </div>

                        <Flex gap="small" wrap className={styles.actions}>
                          <Button
                            type="link"
                            onClick={() =>
                              navigate(
                                AppRoute.TOURNAMENT.replace(
                                  ':id',
                                  registration.tournamentId,
                                ),
                              )
                            }
                          >
                            Открыть турнир
                          </Button>
                          {canCancel && (
                            <Button
                              danger
                              loading={cancelRegistrationMutation.isPending}
                              onClick={() =>
                                confirmAction(
                                  'Отменить вашу регистрацию?',
                                  'Отменить регистрацию',
                                  async () => {
                                    try {
                                      await cancelRegistrationMutation.mutateAsync(
                                        {
                                          id: registration.id,
                                          tournamentId:
                                            registration.tournamentId,
                                        },
                                      );
                                      notification.success({
                                        message: 'Регистрация отменена',
                                      });
                                    } catch (error) {
                                      const axiosError = error as AxiosError<{
                                        message?: string;
                                      }>;

                                      notification.error({
                                        message:
                                          'Не удалось отменить регистрацию',
                                        description:
                                          axiosError.response?.data?.message ??
                                          'Попробуйте ещё раз позже',
                                      });
                                    }
                                  },
                                )
                              }
                            >
                              Отменить регистрацию
                            </Button>
                          )}
                        </Flex>
                      </Flex>

                      <div className={styles.detailsGrid}>
                        <div className={styles.detailItem}>
                          <Typography.Text className={styles.detailLabel}>
                            Начало турнира
                          </Typography.Text>
                          <Typography.Text className={styles.detailValue}>
                            {formatTournamentDate(tournament?.startAt)}
                          </Typography.Text>
                        </div>

                        <div className={styles.detailItem}>
                          <Typography.Text className={styles.detailLabel}>
                            Дедлайн регистрации
                          </Typography.Text>
                          <Typography.Text className={styles.detailValue}>
                            {formatTournamentDate(
                              tournament?.registrationDeadline,
                            )}
                          </Typography.Text>
                        </div>

                        <div className={styles.detailItem}>
                          <Typography.Text className={styles.detailLabel}>
                            Подтверждено заявок
                          </Typography.Text>
                          <Typography.Text className={styles.detailValue}>
                            {tournament
                              ? `${approvedRegistrationsCount} / ${tournament.maxParticipants}`
                              : 'Не указано'}
                          </Typography.Text>
                        </div>

                        <div className={styles.detailItem}>
                          <Typography.Text className={styles.detailLabel}>
                            Дата моей регистрации
                          </Typography.Text>
                          <Typography.Text className={styles.detailValue}>
                            {formatTournamentDate(registration.createdAt)}
                          </Typography.Text>
                        </div>
                      </div>
                    </Card>
                  </List.Item>
                );
              }}
            />
          )}
        </div>
      </Flex>
    </Card>
  );
};
