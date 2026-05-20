import { Button, Tag, Tooltip, Typography } from 'antd';
import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FC,
  type ReactNode,
} from 'react';

import {
  TournamentMatchSlot,
  TournamentMatchStatus,
  TournamentMatchWinReason,
  type TournamentBracketRoundDto,
  type TournamentMatchDto,
} from '@/api/types/tournaments.types';
import { UserAvatar } from '@/components/user-avatar';
import { getTournamentRoundTitle } from '@/utils/get-tournament-round-title.util';

import styles from './tournament-bracket.styles.module.scss';
import type { TournamentBracketProps } from './tournament-bracket.types';

const MATCH_WIDTH = 320;
const MATCH_GAP = 16;
const ROUND_GAP = 16;
const BOARD_PADDING_TOP = 12;
const BOARD_PADDING_BOTTOM = 8;
const COMPACT_MATCH_HEIGHT = 136;
const ACTION_MATCH_HEIGHT = 168;

type ConnectorSegments = {
  startX: number;
  startY: number;
  middleX: number;
  endY: number;
  endX: number;
};

type MatchLayout = {
  left: number;
  top: number;
  width: number;
  height: number;
  centerY: number;
};

type MatchParticipant = NonNullable<TournamentMatchDto['participantA']>;

const getParticipantName = (participant?: MatchParticipant | null) => {
  if (!participant) {
    return '—';
  }

  return `${participant.surname} ${participant.name}`;
};

const getStatusText = (match: TournamentMatchDto) => {
  if (match.winReason === TournamentMatchWinReason.Bye) {
    return 'Свободный проход';
  }

  switch (match.status) {
    case TournamentMatchStatus.Ready:
      return 'Готов';
    case TournamentMatchStatus.Completed:
      return 'Завершён';
    default:
      return 'Ожидает';
  }
};

const hasAnyParticipant = (match: TournamentMatchDto) => {
  return Boolean(match.participantA || match.participantB);
};

const getVisibleMatches = (round: TournamentBracketRoundDto) => {
  if (round.roundIndex !== 1) {
    return round.matches;
  }

  return round.matches.filter(hasAnyParticipant);
};

const renderParticipantName = (
  participant: MatchParticipant | null | undefined,
  currentUserId?: string | null,
  userId?: string | null,
  isWinner?: boolean,
) => {
  const isCurrentUser = Boolean(
    currentUserId && userId && currentUserId === userId,
  );

  return (
    <Typography.Text
      className={[
        styles.participantText,
        isWinner ? styles.winner : '',
        isCurrentUser ? styles.currentUserName : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {getParticipantName(participant)}
    </Typography.Text>
  );
};

type RenderSlotParams = {
  match: TournamentMatchDto;
  slot: TournamentMatchSlot;
  canOpenProfile?: boolean;
  currentUserId?: string | null;
  onUserClick?: (user: MatchParticipant) => void;
};

const renderSlot = ({
  match,
  slot,
  canOpenProfile,
  currentUserId,
  onUserClick,
}: RenderSlotParams): ReactNode => {
  const userId =
    slot === TournamentMatchSlot.A
      ? match.participantAUserId
      : match.participantBUserId;
  const participant =
    slot === TournamentMatchSlot.A ? match.participantA : match.participantB;
  const score = slot === TournamentMatchSlot.A ? match.scoreA : match.scoreB;
  const isWinner =
    match.winnerSlot === slot || (!!userId && userId === match.winnerUserId);
  const isCompletedWithScores =
    match.status === TournamentMatchStatus.Completed &&
    match.scoreA !== null &&
    match.scoreB !== null;
  const isByeSlot =
    match.winReason === TournamentMatchWinReason.Bye && !participant && !userId;
  const scoreClassName = isCompletedWithScores
    ? isWinner
      ? styles.winnerScore
      : styles.loserScore
    : undefined;
  const isCurrentUser = Boolean(
    currentUserId && userId && currentUserId === userId,
  );

  const participantContent = isByeSlot ? (
    <Typography.Text type="secondary">Свободный проход</Typography.Text>
  ) : participant ? (
    <>
      <UserAvatar
        className={styles.participantAvatar}
        src={participant.photoUrl}
        name={participant.name}
        surname={participant.surname}
        size={32}
      />
      <div className={styles.participantInfo}>
        {renderParticipantName(participant, currentUserId, userId, isWinner)}
      </div>
    </>
  ) : (
    <Typography.Text type="secondary">—</Typography.Text>
  );

  const clickable =
    canOpenProfile && participant && participant.id && onUserClick ? (
      <button
        className={styles.participantButton}
        type="button"
        onClick={() => onUserClick(participant)}
      >
        {participantContent}
      </button>
    ) : (
      <div className={styles.participantStatic}>{participantContent}</div>
    );

  const participantNode = isCurrentUser ? (
    <Tooltip title="Это вы">{clickable}</Tooltip>
  ) : (
    clickable
  );

  return (
    <div className={styles.slot}>
      <div className={styles.slotMain}>{participantNode}</div>
      <Typography.Text
        className={[styles.scoreValue, scoreClassName]
          .filter(Boolean)
          .join(' ')}
        type={score === null ? 'secondary' : undefined}
      >
        {score ?? '—'}
      </Typography.Text>
    </div>
  );
};

export const TournamentBracket: FC<TournamentBracketProps> = ({
  currentUserId,
  rounds,
  canOpenProfile,
  canSetResult,
  onUserClick,
  onSetResult,
}) => {
  const matchRefs = useRef(new Map<string, HTMLDivElement>());
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [measuredHeights, setMeasuredHeights] = useState<
    Record<string, number>
  >({});
  const [connectorSegments, setConnectorSegments] = useState<
    ConnectorSegments[]
  >([]);

  const visibleRounds = useMemo(() => {
    return rounds.map(getVisibleMatches);
  }, [rounds]);

  const getMatchHeight = useCallback(
    (match: TournamentMatchDto) => {
      return (
        measuredHeights[match.id] ??
        (canSetResult && match.status === TournamentMatchStatus.Ready
          ? ACTION_MATCH_HEIGHT
          : COMPACT_MATCH_HEIGHT)
      );
    },
    [canSetResult, measuredHeights],
  );

  const layout = useMemo(() => {
    const positions = new Map<string, MatchLayout>();
    const roundPositions = rounds.map((_, roundIndex) => {
      return roundIndex * (MATCH_WIDTH + ROUND_GAP);
    });
    let boardHeight = BOARD_PADDING_TOP + BOARD_PADDING_BOTTOM;

    visibleRounds.forEach((matches, roundIndex) => {
      const left = roundPositions[roundIndex] ?? 0;

      if (roundIndex === 0) {
        let cursorY = BOARD_PADDING_TOP;

        matches.forEach((match) => {
          const height = getMatchHeight(match);
          positions.set(match.id, {
            left,
            top: cursorY,
            width: MATCH_WIDTH,
            height,
            centerY: cursorY + height / 2,
          });
          cursorY += height + MATCH_GAP;
        });

        boardHeight = Math.max(
          boardHeight,
          cursorY - MATCH_GAP + BOARD_PADDING_BOTTOM,
        );
        return;
      }

      const previousRound = visibleRounds[roundIndex - 1] ?? [];

      matches.forEach((match, matchIndex) => {
        const height = getMatchHeight(match);
        const childA = previousRound[matchIndex * 2];
        const childB = previousRound[matchIndex * 2 + 1];
        const previousA = childA ? positions.get(childA.id) : undefined;
        const previousB = childB ? positions.get(childB.id) : undefined;

        if (!previousA || !previousB) {
          return;
        }

        const centerY = (previousA.centerY + previousB.centerY) / 2;
        const top = centerY - height / 2;

        positions.set(match.id, {
          left,
          top,
          width: MATCH_WIDTH,
          height,
          centerY,
        });
        boardHeight = Math.max(
          boardHeight,
          top + height + BOARD_PADDING_BOTTOM,
        );
      });
    });

    return {
      boardHeight,
      boardWidth:
        rounds.length > 0
          ? rounds.length * MATCH_WIDTH + (rounds.length - 1) * ROUND_GAP
          : MATCH_WIDTH,
      positions,
    };
  }, [getMatchHeight, rounds, visibleRounds]);

  const headerGridStyle = useMemo<CSSProperties>(() => {
    return {
      gridTemplateColumns:
        rounds.length > 0
          ? `repeat(${rounds.length}, ${MATCH_WIDTH}px)`
          : '1fr',
    };
  }, [rounds.length]);

  const measureMatchHeights = useCallback(() => {
    const nextHeights: Record<string, number> = {};

    matchRefs.current.forEach((node, matchId) => {
      nextHeights[matchId] = Math.round(node.getBoundingClientRect().height);
    });

    setMeasuredHeights((current) => {
      const currentKeys = Object.keys(current);
      const nextKeys = Object.keys(nextHeights);
      const hasSameKeys =
        currentKeys.length === nextKeys.length &&
        nextKeys.every((key) => current[key] === nextHeights[key]);

      return hasSameKeys ? current : nextHeights;
    });
  }, []);

  useLayoutEffect(() => {
    measureMatchHeights();
  }, [measureMatchHeights, rounds, canSetResult, currentUserId]);

  const measureConnectors = useCallback(() => {
    const board = boardRef.current;
    if (!board) {
      return;
    }

    const boardRect = board.getBoundingClientRect();
    const nextSegments: ConnectorSegments[] = [];
    const connectorInset = 1;

    rounds.forEach((round) => {
      round.matches.forEach((match) => {
        if (!match.nextMatchId) {
          return;
        }

        const sourceNode = matchRefs.current.get(match.id);
        const targetNode = matchRefs.current.get(match.nextMatchId);

        if (!sourceNode || !targetNode) {
          return;
        }

        const sourceRect = sourceNode.getBoundingClientRect();
        const targetRect = targetNode.getBoundingClientRect();

        const startX = Math.round(
          sourceRect.right - boardRect.left + connectorInset,
        );
        const startY = Math.round(
          sourceRect.top - boardRect.top + sourceRect.height / 2,
        );
        const endX = Math.round(
          targetRect.left - boardRect.left - connectorInset,
        );
        const endY = Math.round(
          targetRect.top - boardRect.top + targetRect.height / 2,
        );
        const middleX = (startX + endX) / 2;

        nextSegments.push({
          startX,
          startY,
          middleX,
          endY,
          endX,
        });
      });
    });

    setConnectorSegments(nextSegments);
  }, [rounds]);

  useLayoutEffect(() => {
    measureConnectors();
  }, [
    measureConnectors,
    layout.boardHeight,
    layout.boardWidth,
    measuredHeights,
  ]);

  useLayoutEffect(() => {
    const handleResize = () => {
      measureMatchHeights();
      measureConnectors();
    };

    const resizeObserver = new ResizeObserver(() => {
      measureMatchHeights();
      measureConnectors();
    });

    matchRefs.current.forEach((node) => {
      resizeObserver.observe(node);
    });

    if (boardRef.current) {
      resizeObserver.observe(boardRef.current);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, [
    measureConnectors,
    measureMatchHeights,
    rounds,
    currentUserId,
    canSetResult,
  ]);

  const setMatchRef = useCallback(
    (matchId: string) => (node: HTMLDivElement | null) => {
      if (node) {
        matchRefs.current.set(matchId, node);
      } else {
        matchRefs.current.delete(matchId);
      }
    },
    [],
  );

  return (
    <div className={styles.scroll}>
      <div className={styles.content}>
        <div className={styles.bodyScroll}>
          <div className={styles.viewport}>
            <div className={styles.track} style={{ width: layout.boardWidth }}>
              <div className={styles.headerRow} style={headerGridStyle}>
                {rounds.map((round) => (
                  <div key={round.roundIndex} className={styles.roundHeader}>
                    <Typography.Title level={5} className={styles.roundTitle}>
                      {getTournamentRoundTitle(round.roundIndex, rounds.length)}
                    </Typography.Title>
                  </div>
                ))}
              </div>

              <div
                className={styles.board}
                ref={boardRef}
                style={{
                  height: layout.boardHeight,
                  width: layout.boardWidth,
                }}
              >
                <svg
                  className={styles.connectors}
                  viewBox={`0 0 ${layout.boardWidth} ${layout.boardHeight}`}
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {connectorSegments.flatMap((segment, index) => [
                    <line
                      key={`connector-${index}-start`}
                      x1={segment.startX}
                      y1={segment.startY}
                      x2={segment.middleX}
                      y2={segment.startY}
                    />,
                    <line
                      key={`connector-${index}-middle`}
                      x1={segment.middleX}
                      y1={segment.startY}
                      x2={segment.middleX}
                      y2={segment.endY}
                    />,
                    <line
                      key={`connector-${index}-end`}
                      x1={segment.middleX}
                      y1={segment.endY}
                      x2={segment.endX}
                      y2={segment.endY}
                    />,
                  ])}
                </svg>

                {rounds.map((round, roundIndex) => {
                  const roundLeft = roundIndex * (MATCH_WIDTH + ROUND_GAP);

                  return (
                    <section
                      key={round.roundIndex}
                      className={styles.round}
                      style={{
                        left: roundLeft,
                        width: MATCH_WIDTH,
                        height: layout.boardHeight,
                      }}
                    >
                      {getVisibleMatches(round).map((match) => {
                        const matchLayout = layout.positions.get(match.id);
                        const canEditResult =
                          canSetResult &&
                          match.status === TournamentMatchStatus.Ready;
                        const isCurrentUserMatch = Boolean(
                          currentUserId &&
                            (match.participantAUserId === currentUserId ||
                              match.participantBUserId === currentUserId),
                        );

                        return (
                          <div
                            key={match.id}
                            ref={setMatchRef(match.id)}
                            className={[
                              styles.matchCard,
                              isCurrentUserMatch
                                ? styles.currentUserMatchCard
                                : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            style={{
                              top: matchLayout?.top ?? BOARD_PADDING_TOP,
                              width: MATCH_WIDTH,
                              height:
                                matchLayout?.height ??
                                (canEditResult
                                  ? ACTION_MATCH_HEIGHT
                                  : COMPACT_MATCH_HEIGHT),
                            }}
                          >
                            <div className={styles.meta}>
                              <Typography.Text type="secondary">
                                Матч {match.matchIndex}
                              </Typography.Text>
                              <Tag className={styles.statusTag}>
                                {getStatusText(match)}
                              </Tag>
                            </div>
                            {renderSlot({
                              match,
                              slot: TournamentMatchSlot.A,
                              canOpenProfile,
                              currentUserId,
                              onUserClick,
                            })}
                            {renderSlot({
                              match,
                              slot: TournamentMatchSlot.B,
                              canOpenProfile,
                              currentUserId,
                              onUserClick,
                            })}
                            {canEditResult && (
                              <div className={styles.actionArea}>
                                <Button
                                  size="small"
                                  onClick={() => onSetResult?.(match)}
                                >
                                  Указать результат
                                </Button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </section>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
