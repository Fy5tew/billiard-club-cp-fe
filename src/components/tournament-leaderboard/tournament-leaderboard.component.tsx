import { Table, Tooltip, Typography } from 'antd';
import { type FC } from 'react';

import type { TournamentLeaderboardItemDto } from '@/api/types/tournaments.types';
import { UserAvatar } from '@/components/user-avatar';
import { getTournamentRoundTitle } from '@/utils/get-tournament-round-title.util';

import styles from './tournament-leaderboard.styles.module.scss';
import type { TournamentLeaderboardProps } from './tournament-leaderboard.types';

export const TournamentLeaderboard: FC<TournamentLeaderboardProps> = ({
  items,
  isLoading,
  currentUserId,
  bracketSize,
  canOpenProfile,
  onUserClick,
}) => {
  const isCurrentUserRow = (item: TournamentLeaderboardItemDto) => {
    return Boolean(currentUserId && item.userId === currentUserId);
  };

  const getLeaderboardStageText = (place: number) => {
    if (place === 1) {
      return 'Победитель';
    }

    if (!bracketSize || bracketSize < 2) {
      return 'Участник сетки';
    }

    const totalRounds = Math.log2(bracketSize);
    let remainingPositions = place - 2;

    for (let roundIndex = totalRounds; roundIndex >= 1; roundIndex -= 1) {
      const groupSize = 2 ** (totalRounds - roundIndex);

      if (remainingPositions < groupSize) {
        return getTournamentRoundTitle(roundIndex, totalRounds);
      }

      remainingPositions -= groupSize;
    }

    return 'Участник сетки';
  };

  return (
    <div className={styles.tableWrapper}>
      <div className={styles.scrollArea}>
        <Table<TournamentLeaderboardItemDto>
          rowKey={(item) => item.userId ?? String(item.place)}
          dataSource={items}
          loading={isLoading}
          pagination={false}
          style={{ width: '100%' }}
          rowClassName={(item) =>
            isCurrentUserRow(item) ? styles.currentUserRow : ''
          }
          columns={[
            {
              title: 'Место',
              dataIndex: 'place',
              key: 'place',
              width: 72,
            },
            {
              title: 'Участник',
              dataIndex: 'user',
              key: 'user',
              render: (_, item) => {
                const user = item.user;

                if (!user) {
                  return (
                    <Typography.Text type="secondary">
                      Не найден
                    </Typography.Text>
                  );
                }

                const name = `${user.surname} ${user.name}`;
                const content =
                  canOpenProfile && user.id ? (
                    <button
                      className={styles.userCell}
                      type="button"
                      onClick={() => onUserClick?.(user)}
                    >
                      <UserAvatar
                        className={styles.userAvatar}
                        src={user.photoUrl}
                        name={user.name}
                        surname={user.surname}
                        size={40}
                      />
                      <div className={styles.userInfo}>
                        <Typography.Text strong>{name}</Typography.Text>
                        {user.email && (
                          <Typography.Text type="secondary">
                            {user.email}
                          </Typography.Text>
                        )}
                      </div>
                    </button>
                  ) : (
                    <div className={styles.userCellStatic}>
                      <UserAvatar
                        className={styles.userAvatar}
                        src={user.photoUrl}
                        name={user.name}
                        surname={user.surname}
                        size={40}
                      />
                      <div className={styles.userInfo}>
                        <Typography.Text strong>{name}</Typography.Text>
                        {user.email && (
                          <Typography.Text type="secondary">
                            {user.email}
                          </Typography.Text>
                        )}
                      </div>
                    </div>
                  );

                return isCurrentUserRow(item) ? (
                  <Tooltip title="Это вы">{content}</Tooltip>
                ) : (
                  content
                );
              },
            },
            {
              title: 'Матчей',
              dataIndex: 'matchesPlayed',
              key: 'matchesPlayed',
              width: 92,
            },
            {
              title: 'Побед',
              dataIndex: 'wins',
              key: 'wins',
              width: 88,
            },
            {
              title: 'Поражений',
              dataIndex: 'losses',
              key: 'losses',
              width: 112,
            },
            {
              title: 'Счёт',
              key: 'score',
              width: 88,
              render: (_, item) => (
                <span className={styles.score}>
                  {item.scoreFor}:{item.scoreAgainst}
                </span>
              ),
            },
            {
              title: 'Разница',
              dataIndex: 'scoreDiff',
              key: 'scoreDiff',
              width: 96,
            },
            {
              title: 'Стадия',
              key: 'stage',
              render: (_, item) => (
                <span className={styles.stage}>
                  {getLeaderboardStageText(item.place)}
                </span>
              ),
            },
          ]}
          tableLayout="fixed"
        />
      </div>
    </div>
  );
};
