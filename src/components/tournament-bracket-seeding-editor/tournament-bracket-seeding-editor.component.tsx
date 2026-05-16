import { Button, Select, Typography, message } from 'antd';
import { useEffect, useMemo, useState, type FC } from 'react';

import {
  TournamentMatchSlot,
  TournamentRegistrationStatus,
} from '@/api/types/tournaments.types';

import styles from './tournament-bracket-seeding-editor.styles.module.scss';
import type { TournamentBracketSeedingEditorProps } from './tournament-bracket-seeding-editor.types';

type SlotKey = `${string}:${TournamentMatchSlot}`;

const getSlotKey = (matchId: string, slot: TournamentMatchSlot): SlotKey => {
  return `${matchId}:${slot}`;
};

export const TournamentBracketSeedingEditor: FC<
  TournamentBracketSeedingEditorProps
> = ({
  bracket,
  participants,
  canEdit = true,
  canConfirm = true,
  isActionLoading,
  onSave,
  onRandomize,
  onConfirm,
}) => {
  const firstRound = bracket.rounds[0];
  const attendedParticipants = participants.filter(
    (participant) =>
      participant.status === TournamentRegistrationStatus.Attended &&
      Boolean(participant.userId),
  );
  const initialSlots = useMemo(() => {
    const values: Record<SlotKey, string | null> = {};

    firstRound?.matches.forEach((match) => {
      values[getSlotKey(match.id, TournamentMatchSlot.A)] =
        match.participantAUserId;
      values[getSlotKey(match.id, TournamentMatchSlot.B)] =
        match.participantBUserId;
    });

    return values;
  }, [firstRound]);
  const [slotValues, setSlotValues] = useState(initialSlots);

  useEffect(() => {
    setSlotValues(initialSlots);
  }, [initialSlots]);

  const selectedUserIdsList = Object.values(slotValues).filter(
    Boolean,
  ) as string[];
  const selectedUserIds = new Set(selectedUserIdsList);
  const hasDuplicateParticipants =
    selectedUserIds.size !== selectedUserIdsList.length;
  const hasAllParticipants =
    selectedUserIdsList.length === attendedParticipants.length;
  const hasUnsavedChanges =
    JSON.stringify(slotValues) !== JSON.stringify(initialSlots);

  const options = attendedParticipants.map((participant) => ({
    value: participant.userId!,
    label: participant.user
      ? `${participant.user.surname} ${participant.user.name}`
      : participant.userId!,
  }));

  const updateSlot = (key: SlotKey, userId: string | null) => {
    setSlotValues((current) => ({
      ...current,
      [key]: userId,
    }));
  };

  const handleSave = () => {
    if (hasDuplicateParticipants) {
      message.error('Один участник не может быть выбран дважды');
      return;
    }

    onSave({
      slots: Object.entries(slotValues).map(([key, userId]) => {
        const [matchId, slot] = key.split(':') as [string, TournamentMatchSlot];

        return { matchId, slot, userId };
      }),
    });
  };

  return (
    <div className={styles.panel}>
      <div className={styles.scrollArea}>
        <div className={styles.matches}>
          {firstRound?.matches.map((match) => (
            <div key={match.id} className={styles.match}>
              <Typography.Text strong>Матч {match.matchIndex}</Typography.Text>
              {[TournamentMatchSlot.A, TournamentMatchSlot.B].map((slot) => {
                const key = getSlotKey(match.id, slot);

                return (
                  <Select
                    key={key}
                    allowClear
                    placeholder={
                      slot === TournamentMatchSlot.A
                        ? 'Участник A'
                        : 'Участник B'
                    }
                    value={slotValues[key] ?? undefined}
                    options={options.map((option) => ({
                      ...option,
                      disabled:
                        selectedUserIds.has(option.value) &&
                        option.value !== slotValues[key],
                    }))}
                    disabled={!canEdit}
                    onChange={(value) => updateSlot(key, value ?? null)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div className={styles.actions}>
        {canEdit && (
          <>
            <Button
              loading={isActionLoading}
              disabled={!hasUnsavedChanges || hasDuplicateParticipants}
              onClick={handleSave}
            >
              Сохранить расстановку
            </Button>
            <Button loading={isActionLoading} onClick={onRandomize}>
              Перемешать заново
            </Button>
          </>
        )}
        {canConfirm && (
          <Button
            type="primary"
            loading={isActionLoading}
            disabled={
              hasUnsavedChanges ||
              hasDuplicateParticipants ||
              !hasAllParticipants
            }
            onClick={onConfirm}
          >
            Зафиксировать турнирную сетку
          </Button>
        )}
      </div>
    </div>
  );
};
