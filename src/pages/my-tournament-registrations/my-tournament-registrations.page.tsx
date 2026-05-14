import { Button, Card, Flex, List, Tag, Typography, notification } from 'antd';
import type { AxiosError } from 'axios';
import dayjs from 'dayjs';
import type { FC } from 'react';
import { useNavigate } from 'react-router';

import { useCancelTournamentRegistrationById } from '@/api/hooks/tournaments/cancel-tournament-registration-by-id.mutation';
import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { useTournaments } from '@/api/hooks/tournaments/tournaments.query';
import {
  TournamentRegistrationStatus,
  TournamentStatus,
} from '@/api/types/tournaments.types';
import { RowsSkeleton } from '@/components/content-skeletons';
import { AppRoute } from '@/constants/app-route.constants';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';
import { registrationStatusToText } from '@/utils/registration-status-to-text.util';

import styles from './my-tournament-registrations.styles.module.scss';

const CANCELABLE_REGISTRATION_STATUSES: TournamentRegistrationStatus[] = [
  TournamentRegistrationStatus.Pending,
  TournamentRegistrationStatus.Approved,
];

export const MyTournamentRegistrationsPage: FC = () => {
  const navigate = useNavigate();
  const registrationsQuery = useMyTournamentRegistrations();
  const registrations = registrationsQuery.data ?? [];
  const { data: tournaments } = useTournaments();
  const cancelRegistrationMutation = useCancelTournamentRegistrationById();
  const isLoading = registrationsQuery.isFetching;
  const isError = registrationsQuery.isError && !registrationsQuery.data;

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  return (
    <Card className={styles.panel} styles={{ body: { height: '100%' } }}>
      <Flex justify="space-between" gap="large" style={{ marginBottom: 24 }}>
        <Typography.Title style={{ margin: 0 }}>
          Мои регистрации на турниры
        </Typography.Title>
      </Flex>

      {isLoading ? (
        <RowsSkeleton rowCount={5} />
      ) : (
        <List
          dataSource={registrations}
          locale={{ emptyText: 'У вас пока нет регистраций на турниры' }}
          renderItem={(registration) => {
            const tournament = tournaments?.find(
              (item) => item.id === registration.tournamentId,
            );
            const canCancelBeforeStart =
              tournament?.status !== TournamentStatus.InProgress &&
              tournament?.status !== TournamentStatus.Completed &&
              tournament?.status !== TournamentStatus.Cancelled &&
              dayjs().isBefore(dayjs(tournament?.startAt));
            const canCancel =
              canCancelBeforeStart &&
              CANCELABLE_REGISTRATION_STATUSES.includes(registration.status);

            return (
              <List.Item
                actions={[
                  <Button
                    key="open"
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
                  </Button>,
                  canCancel ? (
                    <Button
                      key="cancel"
                      danger
                      loading={cancelRegistrationMutation.isPending}
                      onClick={async () => {
                        try {
                          await cancelRegistrationMutation.mutateAsync({
                            id: registration.id,
                            tournamentId: registration.tournamentId,
                          });
                          notification.success({
                            message: 'Регистрация отменена',
                          });
                        } catch (error) {
                          const axiosError = error as AxiosError<{
                            message?: string;
                          }>;

                          notification.error({
                            message: 'Не удалось отменить регистрацию',
                            description:
                              axiosError.response?.data?.message ??
                              'Попробуйте ещё раз позже',
                          });
                        }
                      }}
                    >
                      Отменить регистрацию
                    </Button>
                  ) : (
                    <span key="stub" />
                  ),
                ]}
              >
                <List.Item.Meta
                  title={tournament?.title ?? registration.tournamentId}
                  description={`Турнир: ${registration.tournamentId}`}
                />
                <Tag color={registrationStatusToColor(registration.status)}>
                  {registrationStatusToText(registration.status)}
                </Tag>
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
};
