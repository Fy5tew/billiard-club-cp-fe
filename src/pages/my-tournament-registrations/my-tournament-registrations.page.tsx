import { Card, Empty, Flex, List, Typography } from 'antd';
import { useMemo, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useMyTournamentRegistrations } from '@/api/hooks/tournaments/my-tournament-registrations.query';
import { RowsSkeleton } from '@/components/content-skeletons';
import { PageHeader } from '@/components/page-header';
import { TournamentHistoryCard } from '@/components/tournament-history-card';
import { AppRoute } from '@/constants/app-route.constants';

import styles from './my-tournament-registrations.styles.module.scss';

export const MyTournamentRegistrationsPage: FC = () => {
  const navigate = useNavigate();
  const registrationsQuery = useMyTournamentRegistrations();
  const isLoading = registrationsQuery.isFetching;
  const isError = registrationsQuery.isError && !registrationsQuery.data;

  const registrationItems = useMemo(() => {
    const registrations = registrationsQuery.data ?? [];

    return registrations.map((registration) => ({
      registration,
      tournament: registration.tournament ?? null,
    }));
  }, [registrationsQuery.data]);

  if (isError) {
    return (
      <Flex align="center" justify="center" style={{ height: '100%' }}>
        <Typography.Title level={3} type="danger">
          Не удалось загрузить список турниров
        </Typography.Title>
      </Flex>
    );
  }

  return (
    <Card className={styles.panel} classNames={{ body: styles.panelBody }}>
      <Flex vertical gap="large" className={styles.content}>
        <PageHeader
          eyebrow="История операций"
          title="Мои заявки на турниры"
          subtitle="Ваши заявки, статусы и участия в турнирах"
        />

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
              renderItem={({ registration, tournament }) => (
                <List.Item className={styles.listItem}>
                  <TournamentHistoryCard
                    registration={registration}
                    tournament={tournament}
                    onOpen={() =>
                      void navigate(
                        AppRoute.TOURNAMENT.replace(
                          ':id',
                          registration.tournamentId,
                        ),
                      )
                    }
                  />
                </List.Item>
              )}
            />
          )}
        </div>
      </Flex>
    </Card>
  );
};
