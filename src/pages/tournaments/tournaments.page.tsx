import { Button, Card, Flex, List, Typography } from 'antd';
import { Tabs, type TabsProps } from 'antd';
import dayjs from 'dayjs';
import { useState, type FC } from 'react';
import { useNavigate } from 'react-router';

import { useTournaments } from '@/api/hooks/tournaments/tournaments.query';
import {
  TournamentStatus,
  type TournamentDto,
} from '@/api/types/tournaments.types';
import { Loader } from '@/components/loader';
import { TournamentCard } from '@/components/tournament-card';
import { AppRoute } from '@/constants/app-route.constants';
import { useCurrentUserTournamentsPermissions } from '@/hooks/current-user-tournaments-permissions.hook';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import styles from './tournaments.styles.module.scss';

const TABS: TabsProps['items'] = [
  {
    key: String(TournamentStatus.Cancelled),
    label: tournamentStatusToText(TournamentStatus.Cancelled),
  },
  {
    key: String(TournamentStatus.Draft),
    label: tournamentStatusToText(TournamentStatus.Draft),
  },
  {
    key: String(TournamentStatus.Published),
    label: tournamentStatusToText(TournamentStatus.Published),
  },
  {
    key: String(TournamentStatus.RegistrationClosed),
    label: tournamentStatusToText(TournamentStatus.RegistrationClosed),
  },
  {
    key: String(TournamentStatus.InProgress),
    label: tournamentStatusToText(TournamentStatus.InProgress),
  },
  {
    key: String(TournamentStatus.Completed),
    label: tournamentStatusToText(TournamentStatus.Completed),
  },
];

export const TournamentsPage: FC = () => {
  const navigate = useNavigate();
  const { data: tournaments, isPending, isError } = useTournaments();
  const { canCreateTournament, canCreateTournamentRegistration } =
    useCurrentUserTournamentsPermissions();
  const [selectedTab, setSelectedTab] = useState<TournamentStatus>(
    TournamentStatus.Published,
  );

  const handleTournamentClick = ({ id }: TournamentDto) => {
    void navigate(AppRoute.TOURNAMENT.replace(':id', id));
  };

  const handleTabChange = (newTab: string) => {
    setSelectedTab(Number(newTab) as TournamentStatus);
  };

  if (isPending) {
    return <Loader />;
  }

  if (isError) {
    return <h1>Something went wrong</h1>;
  }

  const filteredTournaments = canCreateTournamentRegistration
    ? tournaments.filter(({ registrationDeadline, status }) => {
        return (
          status === TournamentStatus.Published &&
          dayjs(registrationDeadline).isAfter(dayjs())
        );
      })
    : tournaments.filter(({ status }) => status === selectedTab);

  return (
    <Card
      className={styles.panel}
      styles={{
        body: { height: '100%', display: 'flex', flexDirection: 'column' },
      }}
    >
      <Flex justify="space-between" gap="large">
        <Typography.Title>Турниры</Typography.Title>
        {canCreateTournament && (
          <Button onClick={() => navigate(AppRoute.CREATE_TOURNAMENT)}>
            Создать турнир
          </Button>
        )}
      </Flex>
      {!canCreateTournamentRegistration && (
        <Tabs
          items={TABS}
          activeKey={String(selectedTab)}
          onChange={handleTabChange}
        />
      )}

      {!filteredTournaments.length ? (
        <Flex align="center" justify="center" flex={1}>
          <Typography.Title level={3}>Турниров пока нет</Typography.Title>
        </Flex>
      ) : (
        <div className={styles.listWrap}>
          <List
            grid={{
              gutter: 16,
              xs: 1,
              sm: 1,
              md: 2,
              lg: 2,
              xl: 3,
              xxl: 3,
            }}
            dataSource={filteredTournaments}
            renderItem={(tournament) => (
              <List.Item>
                <TournamentCard
                  tournament={tournament}
                  onClick={handleTournamentClick}
                />
              </List.Item>
            )}
          />
        </div>
      )}
    </Card>
  );
};
