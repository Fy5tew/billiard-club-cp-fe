import { Alert, Button, Empty, Spin, Typography, notification } from 'antd';
import type { AxiosError } from 'axios';
import { useState, type FC } from 'react';

import { useConfirmTournamentBracketSeeding } from '@/api/hooks/tournaments/confirm-tournament-bracket-seeding.mutation';
import { useCreateTournamentBracket } from '@/api/hooks/tournaments/create-tournament-bracket.mutation';
import { useRandomizeTournamentBracketSeeding } from '@/api/hooks/tournaments/randomize-tournament-bracket-seeding.mutation';
import { useSetTournamentMatchResult } from '@/api/hooks/tournaments/set-tournament-match-result.mutation';
import { useTournamentBracket } from '@/api/hooks/tournaments/tournament-bracket.query';
import { useTournamentParticipants } from '@/api/hooks/tournaments/tournament-participants.query';
import { useUpdateTournamentBracketSeeding } from '@/api/hooks/tournaments/update-tournament-bracket-seeding.mutation';
import {
  TournamentBracketStatus,
  TournamentRegistrationStatus,
  TournamentStatus,
} from '@/api/types/tournaments.types';
import { TournamentBracket } from '@/components/tournament-bracket';
import { TournamentBracketSeedingEditor } from '@/components/tournament-bracket-seeding-editor';
import { TournamentMatchResultModal } from '@/components/tournament-match-result-modal';

import styles from './tournament-bracket-tab.styles.module.scss';
import type {
  MatchResultDraft,
  TournamentBracketTabProps,
} from './tournament-bracket-tab.types';

export const TournamentBracketTab: FC<TournamentBracketTabProps> = ({
  tournament,
  canCreateBracket,
  canEditSeeding,
  canConfirmSeeding,
  canOpenProfile,
  canSetMatchResult,
  currentUserId,
  onUserClick,
  onBracketChange,
}) => {
  const [matchResultDraft, setMatchResultDraft] =
    useState<MatchResultDraft>(null);
  const participantsQuery = useTournamentParticipants(tournament.id);
  const bracketQuery = useTournamentBracket(tournament.id);
  const createBracketMutation = useCreateTournamentBracket();
  const randomizeMutation = useRandomizeTournamentBracketSeeding();
  const updateSeedingMutation = useUpdateTournamentBracketSeeding();
  const confirmSeedingMutation = useConfirmTournamentBracketSeeding();
  const setResultMutation = useSetTournamentMatchResult();
  const participants = participantsQuery.data ?? [];
  const bracket = bracketQuery.data ?? null;
  const pendingParticipants = participants.filter(
    ({ status }) => status === TournamentRegistrationStatus.Approved,
  );
  const attendedParticipants = participants.filter(
    ({ status }) => status === TournamentRegistrationStatus.Attended,
  );
  const isActionLoading =
    createBracketMutation.isPending ||
    randomizeMutation.isPending ||
    updateSeedingMutation.isPending ||
    confirmSeedingMutation.isPending ||
    setResultMutation.isPending;
  const isLoading =
    participantsQuery.isFetching || bracketQuery.isFetching || isActionLoading;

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

  const handleCreateBracket = async () => {
    try {
      await createBracketMutation.mutateAsync(tournament.id);
      notification.success({ message: 'Турнирная сетка создана' });
      onBracketChange?.();
    } catch (error) {
      handleError(error, 'Не удалось создать турнирную сетку');
    }
  };

  const getCreateBlockReason = () => {
    if (pendingParticipants.length > 0) {
      return 'Сначала отметьте явку всех участников во вкладке «Участники».';
    }

    if (attendedParticipants.length < 2) {
      return 'Для создания турнирной сетки нужно минимум 2 явившихся участника.';
    }

    return null;
  };

  const createBlockReason = getCreateBlockReason();
  const canShowCreateButton =
    canCreateBracket &&
    tournament.status === TournamentStatus.InProgress &&
    !bracket;

  if (
    tournament.status !== TournamentStatus.InProgress &&
    tournament.status !== TournamentStatus.Completed
  ) {
    return (
      <Empty description="Турнирная сетка будет доступна после старта турнира." />
    );
  }

  return (
    <Spin
      spinning={isLoading}
      size="large"
      wrapperClassName={styles.spinWrapper}
    >
      <div className={styles.panel}>
        {!bracket && (
          <div className={styles.emptyCreateState}>
            <Empty
              description={
                <Typography.Text type="secondary">
                  Турнирная сетка ещё не создана.
                </Typography.Text>
              }
            />
            {canShowCreateButton && createBlockReason && (
              <Typography.Text type="secondary">
                {createBlockReason}
              </Typography.Text>
            )}
            {canShowCreateButton && (
              <Button
                type="primary"
                disabled={Boolean(createBlockReason)}
                onClick={handleCreateBracket}
              >
                Создать турнирную сетку
              </Button>
            )}
          </div>
        )}

        {bracket?.status === TournamentBracketStatus.Seeding && (
          <div className={styles.bracketFill}>
            <Alert
              type="info"
              showIcon
              message="Проверьте пары и зафиксируйте турнирную сетку перед началом матчей."
            />
            <div className={styles.bracketViewport}>
              {canEditSeeding || canConfirmSeeding ? (
                <TournamentBracketSeedingEditor
                  bracket={bracket}
                  participants={participants}
                  canEdit={canEditSeeding}
                  canConfirm={canConfirmSeeding}
                  isActionLoading={isActionLoading}
                  onSave={(data) =>
                    updateSeedingMutation.mutate(
                      { tournamentId: tournament.id, slots: data.slots },
                      { onError: (error) => handleError(error) },
                    )
                  }
                  onRandomize={() =>
                    randomizeMutation.mutate(tournament.id, {
                      onError: (error) => handleError(error),
                    })
                  }
                  onConfirm={() =>
                    confirmSeedingMutation.mutate(tournament.id, {
                      onSuccess: () =>
                        notification.success({
                          message: 'Турнирная сетка зафиксирована',
                        }),
                      onError: (error) => handleError(error),
                    })
                  }
                />
              ) : (
                <TournamentBracket
                  rounds={bracket.rounds}
                  currentUserId={currentUserId}
                  canOpenProfile={canOpenProfile}
                  onUserClick={onUserClick}
                />
              )}
            </div>
          </div>
        )}

        {bracket?.status !== TournamentBracketStatus.Seeding && bracket && (
          <div className={styles.bracketFill}>
            <div className={styles.bracketViewport}>
              <TournamentBracket
                rounds={bracket.rounds}
                currentUserId={currentUserId}
                canOpenProfile={canOpenProfile}
                canSetResult={
                  canSetMatchResult &&
                  tournament.status === TournamentStatus.InProgress &&
                  bracket.status === TournamentBracketStatus.Active
                }
                onUserClick={onUserClick}
                onSetResult={setMatchResultDraft}
              />
            </div>
          </div>
        )}
      </div>

      <TournamentMatchResultModal
        open={Boolean(matchResultDraft)}
        match={matchResultDraft}
        confirmLoading={setResultMutation.isPending}
        onCancel={() => setMatchResultDraft(null)}
        onSubmit={async (data) => {
          if (!matchResultDraft) {
            return;
          }

          const winnerUserId =
            data.scoreA > data.scoreB
              ? matchResultDraft.participantAUserId
              : matchResultDraft.participantBUserId;

          if (!winnerUserId) {
            notification.error({
              message: 'Не удалось определить победителя',
              description: 'Проверьте участников матча и попробуйте ещё раз',
            });
            return;
          }

          try {
            await setResultMutation.mutateAsync({
              tournamentId: tournament.id,
              matchId: matchResultDraft.id,
              winnerUserId,
              ...data,
            });
            notification.success({ message: 'Результат сохранён' });
            setMatchResultDraft(null);
            onBracketChange?.();
          } catch (error) {
            handleError(error, 'Не удалось сохранить результат');
          }
        }}
      />
    </Spin>
  );
};
