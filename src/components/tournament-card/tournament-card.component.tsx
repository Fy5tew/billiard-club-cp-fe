import { ClockCircleOutlined, TeamOutlined } from '@ant-design/icons';
import { Card, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { formatTournamentEntryFee } from '@/utils/format-tournament-entry-fee.util';

import styles from './tournament-card.styles.module.scss';
import type { TournamentCardProps } from './tournament-card.types';

export const TournamentCard: FC<TournamentCardProps> = ({
  tournament,
  onClick,
}) => {
  const startAt = dayjs(tournament.startAt).tz(dayjs.tz.guess());
  const endAt = dayjs(tournament.endAt).tz(dayjs.tz.guess());
  const approvedRegistrationsCount = tournament.approvedRegistrationsCount ?? 0;
  const pendingRegistrationsCount = tournament.pendingRegistrationsCount ?? 0;

  const handleClick = () => {
    onClick?.(tournament);
  };

  return (
    <Card hoverable className={styles.card} onClick={handleClick}>
      <div className={styles.header}>
        <div className={styles.heading}>
          <Typography.Title level={4} className={styles.title}>
            {tournament.title}
          </Typography.Title>
        </div>
      </div>

      <div className={styles.facts}>
        <div className={styles.factCard}>
          <Typography.Text className={styles.factLabel}>Начало</Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            {startAt.format('DD.MM.YYYY HH:mm')}
          </Typography.Text>
        </div>
        <div className={styles.factCard}>
          <Typography.Text className={styles.factLabel}>
            Окончание
          </Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            {endAt.format('DD.MM.YYYY HH:mm')}
          </Typography.Text>
        </div>
        <div className={`${styles.factCard} ${styles.factCardWide}`}>
          <Typography.Text className={styles.factLabel}>
            Участники
          </Typography.Text>
          <Typography.Text strong className={styles.factValue}>
            <TeamOutlined /> {approvedRegistrationsCount} /{' '}
            {tournament.maxParticipants}
          </Typography.Text>
          <Typography.Text type="secondary" className={styles.factHint}>
            подтверждено заявок
          </Typography.Text>
        </div>
      </div>

      {pendingRegistrationsCount > 0 && (
        <div className={styles.pendingRow}>
          <Tag color="processing" icon={<ClockCircleOutlined />}>
            На рассмотрении: {pendingRegistrationsCount}
          </Tag>
        </div>
      )}

      <div className={styles.bottomRow}>
        <div className={styles.entryFeeCard}>
          <Typography.Text className={styles.entryFeeLabel}>
            Взнос
          </Typography.Text>
          <Typography.Text className={styles.entryFeeValue}>
            {formatTournamentEntryFee(tournament.entryFee)}
          </Typography.Text>
        </div>
      </div>
    </Card>
  );
};
