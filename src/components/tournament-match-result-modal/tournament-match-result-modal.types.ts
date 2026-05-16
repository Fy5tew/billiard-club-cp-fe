import type { TournamentMatchDto } from '@/api/types/tournaments.types';

export type TournamentMatchResultModalProps = {
  open: boolean;
  match: TournamentMatchDto | null;
  confirmLoading?: boolean;
  onCancel: () => void;
  onSubmit: (data: { scoreA: number; scoreB: number }) => Promise<void> | void;
};
