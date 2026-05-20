import { Card, Flex, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type { FC } from 'react';

import { PRICE_SYMBOL } from '@/constants/content.constants';
import { formatPriceValue, toFiniteNumber } from '@/utils/format-price.util';
import { registrationStatusToColor } from '@/utils/registration-status-to-color.util';
import { registrationStatusToText } from '@/utils/registration-status-to-text.util';
import { tournamentStatusToColor } from '@/utils/tournament-status-to-color.util';
import { tournamentStatusToText } from '@/utils/tournament-status-to-text.util';

import styles from './tournament-history-card.styles.module.scss';
import type { TournamentHistoryCardProps } from './tournament-history-card.types';

const EMPTY_TEXT = 'Не указано';

const formatTournamentDate = (value?: string) => {
  if (!value) {
    return EMPTY_TEXT;
  }

  return dayjs(value).tz(dayjs.tz.guess()).format('DD.MM.YYYY HH:mm');
};

export const TournamentHistoryCard: FC<TournamentHistoryCardProps> = ({
  registration,
  tournament,
  onOpen,
}) => {
  const approvedRegistrationsCount =
    tournament?.approvedRegistrationsCount ?? 0;
  const entryFeeValue = toFiniteNumber(tournament?.entryFee);

  const handleCardClick = () => {
    onOpen?.(registration);
  };

  return (
    <Card
      size="small"
      hoverable={!!onOpen}
      className={styles.card}
      onClick={handleCardClick}
    >
      <div className={styles.layout}>
        <div className={styles.primaryColumn}>
          <div className={styles.headingRow}>
            <div className={styles.headingCopy}>
              <Typography.Title level={4} className={styles.cardTitle}>
                {tournament?.title ?? 'Турнир недоступен'}
              </Typography.Title>
              <Typography.Text className={styles.timeValue}>
                {formatTournamentDate(tournament?.startAt)}
              </Typography.Text>
            </div>

            <div className={styles.statusRow}>
              {tournament && (
                <Tag
                  className={styles.statusTag}
                  color={tournamentStatusToColor(tournament.status)}
                >
                  {tournamentStatusToText(tournament.status)}
                </Tag>
              )}
              <Tag
                className={styles.statusTag}
                color={registrationStatusToColor(registration.status)}
              >
                {registrationStatusToText(registration.status)}
              </Tag>
            </div>
          </div>

          <div className={styles.detailsRow}>
            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Регистрация до
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {formatTournamentDate(tournament?.registrationDeadline)}
              </Typography.Text>
            </div>

            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Подтверждено заявок
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {tournament
                  ? `${approvedRegistrationsCount} / ${tournament.maxParticipants}`
                  : EMPTY_TEXT}
              </Typography.Text>
            </div>

            <div className={styles.detailItem}>
              <Typography.Text className={styles.detailLabel}>
                Дата регистрации
              </Typography.Text>
              <Typography.Text className={styles.detailValue}>
                {formatTournamentDate(registration.createdAt)}
              </Typography.Text>
            </div>
          </div>
        </div>

        <div className={styles.priceColumn}>
          <Typography.Text className={styles.priceLabel}>Взнос</Typography.Text>
          {entryFeeValue === 0 ? (
            <Typography.Text className={styles.freeValue}>
              Бесплатно
            </Typography.Text>
          ) : (
            <Flex align="baseline" gap={6} className={styles.priceBlock}>
              <Typography.Text className={styles.priceValue}>
                {formatPriceValue(entryFeeValue)}
              </Typography.Text>
              <Typography.Text className={styles.priceCurrency}>
                {PRICE_SYMBOL}
              </Typography.Text>
            </Flex>
          )}
        </div>
      </div>
    </Card>
  );
};
