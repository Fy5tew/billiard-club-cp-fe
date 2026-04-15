import { CalendarOutlined, TeamOutlined } from '@ant-design/icons';
import { Card, Flex, Space, Statistic, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { formatTournamentEntryFee } from '@/utils/format-tournament-entry-fee.util';
import { tournamentStatusToColor } from '@/utils/tournament-status-to-color.util';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import styles from './tournament-card.styles.module.scss';
import type { TournamentCardProps } from './tournament-card.types';

export const TournamentCard: FC<TournamentCardProps> = ({
  tournament,
  onClick,
}) => {
  const startAt = dayjs(tournament.startAt).tz(dayjs.tz.guess());
  const endAt = dayjs(tournament.endAt).tz(dayjs.tz.guess());
  const approvedRegistrationsCount = tournament.approvedRegistrationsCount ?? 0;

  const handleClick = () => {
    onClick?.(tournament);
  };

  return (
    <Card
      hoverable
      className={styles.card}
      onClick={handleClick}
      extra={
        <Tag color={tournamentStatusToColor(tournament.status)}>
          {tournamentStatusToText(tournament.status)}
        </Tag>
      }
      title={
        <Typography.Title level={4} className={styles.title}>
          {tournament.title}
        </Typography.Title>
      }
    >
      <Flex vertical gap="middle" className={styles.meta}>
        <Space>
          <CalendarOutlined />
          <Typography.Text>
            {startAt.format('DD.MM.YYYY HH:mm')} -{' '}
            {endAt.format('DD.MM.YYYY HH:mm')}
          </Typography.Text>
        </Space>
        <Space>
          <TeamOutlined />
          <Typography.Text>
            Участники: {approvedRegistrationsCount} /{' '}
            {tournament.maxParticipants}
          </Typography.Text>
        </Space>
        <Statistic
          title="Взнос"
          value={formatTournamentEntryFee(tournament.entryFee)}
        />
      </Flex>
    </Card>
  );
};
